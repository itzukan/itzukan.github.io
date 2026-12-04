"""Check that published free lessons are wired into their discovery paths."""

import argparse
from collections import defaultdict
from dataclasses import dataclass
from html.parser import HTMLParser
from pathlib import Path
import re
from runpy import run_path
import subprocess
import sys
from urllib.parse import urljoin, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://free.itzukan.com"
DOJOS = {"it-passport", "fe", "fe-b", "fe-b-security"}
LESSON = re.compile(r"/materials/([^/]+)/([^/]+)/")
VOID = set("area base br col embed hr img input link meta param source track wbr".split())


@dataclass(eq=False)
class Element:
    tag: str
    attrs: dict
    parent: "Element | None"
    text: str = ""

    def ancestors(self):
        node = self.parent
        while node is not None:
            yield node
            node = node.parent

    def has_class(self, name):
        return name in (self.attrs.get("class") or "").split()


class Page(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.nodes = []
        self.stack = []
        self.feed(source)
        self.close()

    def handle_starttag(self, tag, attrs):
        node = Element(tag, dict(attrs), self.stack[-1] if self.stack else None)
        self.nodes.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, -1, -1):
            if self.stack[index].tag == tag:
                del self.stack[index:]
                break

    def handle_data(self, data):
        for node in self.stack:
            if node.tag == "legend":
                node.text += data


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT).decode("utf-8").split("\0")


def is_noindex(page):
    return any(
        node.tag == "meta"
        and (node.attrs.get("name") or "").lower() in {"robots", "googlebot"}
        and "noindex" in re.split(r"[,\s]+", (node.attrs.get("content") or "").lower())
        for node in page.nodes
    )


def is_lesson(path):
    match = LESSON.fullmatch(path)
    return bool(match and match[1] != "practice" and match[2] != "practice")


def new_public_lessons(base):
    # Include drafts being promoted, untracked local files and renamed URLs.
    added = set(git("diff", "--no-renames", "--name-only", "--diff-filter=A", "-z", base, "--", "materials"))
    added.update(git("ls-files", "--others", "--exclude-standard", "-z", "--", "materials"))
    modified = set(git("diff", "--name-only", "--diff-filter=M", "-z", base, "--", "materials"))
    for name in added | modified:
        path = "/" + Path(name).parent.as_posix() + "/"
        if not name.endswith("/index.html") or not is_lesson(path) or not (ROOT / name).is_file():
            continue
        if is_noindex(Page((ROOT / name).read_text(encoding="utf-8"))):
            continue
        if name in added or is_noindex(Page(git("show", f"{base}:{name}")[0])):
            yield path


def dojo_links(page):
    intended = defaultdict(set)
    links = defaultdict(set)
    for node in page.nodes:
        path = node.attrs.get("href") or ""
        match = LESSON.fullmatch(path)
        if node.tag != "a" or not match or match[1] not in DOJOS | {"topics"}:
            continue
        if match[2] == "practice":
            continue
        ancestors = list(node.ancestors())
        for index, ancestor in enumerate(ancestors):
            series = ancestor.attrs.get("id")
            if series in DOJOS and any(item.has_class("subject") for item in ancestors[:index]):
                intended[path].add(series)
                if node.attrs.get("data-material-id") and (
                    match[1] in DOJOS or "data-dojo-source" in node.attrs
                ):
                    links[path].add(series)
    return intended, links


def questions(page):
    # The browser reads forms from main > section, using labels with input[name=answer].
    sections = {
        node for node in page.nodes if node.tag == "section" and node.parent and node.parent.tag == "main"
    }
    forms = {
        node for node in page.nodes
        if node.tag == "form" and "data-answer" in node.attrs and sections.intersection(node.ancestors())
    }
    for form in forms:
        children = [node for node in page.nodes if form in node.ancestors()]
        options = [
            node.attrs.get("value", "on")
            for node in children
            if node.tag == "input" and node.attrs.get("name") == "answer"
            and any(ancestor.tag == "label" for ancestor in node.ancestors())
        ]
        valid = (
            any(node.tag == "legend" and node.text.strip() for node in children)
            and bool(form.attrs.get("data-correct"))
            and len(options) >= 2
            and len(options) == len(set(options))
            and form.attrs.get("data-answer") in options
        )
        yield set((form.attrs.get("data-dojo-series") or "").split()), valid


def missing_shared_dojo_links(page, path):
    required = {"it-passport", "fe"}
    last_quiz = max(
        (index for index, node in enumerate(page.nodes)
         if node.tag == "form" and "data-answer" in node.attrs
         and any(parent.tag == "main" for parent in node.ancestors())),
        default=-1,
    )
    for node in page.nodes[last_quiz + 1:]:
        if node.tag != "a" or not node.attrs.get("href"):
            continue
        ancestors = list(node.ancestors())
        # Only count links in the lesson body, after the quizzes and outside related cards.
        if not any(parent.tag == "main" for parent in ancestors) or any(
            parent.tag in {"form", "header", "footer", "nav"}
            or parent.has_class("related-materials")
            for parent in ancestors
        ):
            continue
        target = urlsplit(urljoin(ORIGIN + path, node.attrs["href"]))
        if f"{target.scheme}://{target.netloc}" == ORIGIN:
            required.difference_update(
                audience for audience in ("it-passport", "fe")
                if target.path == f"/materials/{audience}/practice/"
            )
    return required


def main(base):
    def read(path):
        return Page((ROOT / path.strip("/") / "index.html").read_text(encoding="utf-8"))

    errors = []
    # Keep the catalogue interpretation identical to the search generator.
    catalogue = run_path(str(ROOT / "scripts/build-materials-search.py"))["Catalogue"]()
    catalogue.feed((ROOT / "materials/all/index.html").read_text(encoding="utf-8"))
    searchable = {card["path"] for card in catalogue.entries}
    sitemap = {
        (node.text or "").strip()
        for node in ElementTree.parse(ROOT / "sitemap.xml").findall(".//{*}loc")
    }
    new_lessons = set(new_public_lessons(base))
    for path in sorted(new_lessons - searchable):
        errors.append(f"{path} 検索対象の教材カードを materials/all/index.html に追加してください。")
    for path in sorted((searchable - {None}) | new_lessons):
        if ORIGIN + path not in sitemap:
            errors.append(f"{path} 本番URLを sitemap.xml に追加してください。")

    for path in sorted(new_lessons):
        page = read(path)
        links = set()
        for node in page.nodes:
            if node.tag == "a" and node.attrs.get("href") and any(
                item.has_class("related-materials") for item in node.ancestors()
            ):
                target = urlsplit(urljoin(ORIGIN + path, node.attrs["href"]))
                if (
                    target.netloc == urlsplit(ORIGIN).netloc and is_lesson(target.path)
                    and target.path != path and (ROOT / target.path.strip("/") / "index.html").is_file()
                ):
                    links.add(target.path)
        if not links:
            errors.append(f"{path} 関連教材欄に、開ける別の個別教材を追加してください。")

    intended, registered = dojo_links(read("/materials/categories/"))
    dojo_pages = set(intended) | new_lessons
    for series in DOJOS:
        dojo_pages.update(
            f"/materials/{series}/{file.parent.name}/"
            for file in (ROOT / "materials" / series).glob("*/index.html")
            if file.parent.name != "practice"
        )
    for path in sorted(dojo_pages):
        file = ROOT / path.strip("/") / "index.html"
        if not file.is_file():
            errors.append(f"{path} 道場のカテゴリに登録されていますが、教材ファイルがありません。")
            continue
        page = read(path)
        if is_noindex(page) and path not in registered:
            continue
        if {"it-passport", "fe"} <= intended[path]:
            for audience in sorted(missing_shared_dojo_links(page, path)):
                errors.append(
                    f"{path} 共通教材の章末に道場「{audience}」へのリンクを追加してください。"
                    f"（/materials/{audience}/practice/）"
                )
        forms = list(questions(page))
        series = LESSON.fullmatch(path)[1]
        expected = ({series} if series in DOJOS else set()) | intended[path]
        expected.update(audience for audiences, _ in forms for audience in audiences)
        for audience in sorted(expected):
            if audience not in DOJOS:
                errors.append(f"{path} 未知の道場区分 data-dojo-series={audience}。")
                continue
            if audience not in registered[path]:
                hint = "（topics のリンクには data-dojo-source も必要）" if series == "topics" else ""
                errors.append(f"{path} 道場「{audience}」の分野内に data-material-id 付きのリンクを追加してください{hint}。")
            if not any(valid and (not audiences or audience in audiences) for audiences, valid in forms):
                errors.append(f"{path} 道場「{audience}」で読み込める確認問題がありません。")

    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"教材チェック通過（追加の個別教材 {len(new_lessons)} 件、道場・新規教材の照合 {len(dojo_pages)} 件）")
    return 0


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", default="HEAD", help="compare new lesson paths against this Git revision")
    args = parser.parse_args()
    sys.exit(main(args.base))
