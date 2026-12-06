"""Build a daily quiz pool and preserve slots through the current JST date."""
import argparse
import hashlib
from datetime import datetime, timedelta, timezone
from html import unescape
import json
from pathlib import Path
import re
from urllib.parse import urlsplit
from xml.etree import ElementTree

SITE = Path(__file__).resolve().parent.parent
OUTPUT = SITE / "assets/daily-question-data.json"
FORM = re.compile(r'<form\b([^>]*\bdata-answer\s*=[^>]*)>(.*?)</form>', re.S | re.I)
DEPENDENT = re.compile(r'(上図|下図|上の(?:図|表|例|式)|次の(?:図|表|コード|プログラム)|前の問題|先ほどの|図(?:の|で示した)|表(?:の例|で示した)|(?:同じ|この|先ほどの|上記の).{0,12}(?:例|図|表|条件|配列|コード|処理)|(?:図書館|この教材)の例|(?:上記|下記|以下|次)の.*(?:を見て|を参照))')
TAG = re.compile(r'<[^>]+>')


def text(markup):
    return " ".join(unescape(TAG.sub(" ", markup)).split())


def attr(markup, name):
    match = re.search(r'(?:^|\s)' + re.escape(name) + r'\s*=\s*(["\'])(.*?)\1', markup, re.S | re.I)
    return unescape(match[2]) if match else ""


def first_text(name, markup):
    match = re.search(rf'<{name}\b[^>]*>(.*?)</{name}>', markup, re.S | re.I)
    return text(match[1]) if match else ""


def extract():
    questions = {}
    skipped = 0
    sitemap = ElementTree.parse(SITE / "sitemap.xml")
    for location in sorted({node.text for node in sitemap.iter() if node.tag.endswith("}loc")}):
        url = urlsplit(location)
        if url.netloc != "free.itzukan.com" or not url.path.startswith("/materials/") or not url.path.endswith("/"):
            continue
        page = SITE / url.path.strip("/") / "index.html"
        if not page.is_file():
            continue
        markup = page.read_text(encoding="utf-8")
        theme = first_text("h1", markup)
        for attributes, body in FORM.findall(markup):
            prompt = first_text("legend", body)
            explanation = re.sub(r"^(?:[✓✔]\s*)?正解[。！!]\s*", "", attr(attributes, "data-correct"))
            pairs = []
            for label in re.findall(r'<label\b[^>]*>(.*?)</label>', body, re.S | re.I):
                input_tag = re.search(r'<input\b[^>]*>', label, re.I)
                if input_tag and attr(input_tag[0], "name") == "answer":
                    pairs.append((attr(input_tag[0], "value"), text(label)))
            values = [value for value, _ in pairs]
            answer = attr(attributes, "data-answer")
            context = []
            for block in re.findall(r'<(?:ul|ol)\b[^>]*class=["\'][^"\']*(?:question-context|dojo-question-conditions)[^"\']*["\'][^>]*>(.*?)</(?:ul|ol)>', body, re.S | re.I):
                context.extend(text(line) for line in re.findall(r'<li\b[^>]*>(.*?)</li>', block, re.S | re.I))
            code = re.search(r'<pre\b[^>]*class=["\'][^"\']*question-code[^"\']*["\'][^>]*>(.*?)</pre>', body, re.S | re.I)
            if not (theme and prompt and explanation and len(values) >= 2 and len(set(values)) == len(values)
                    and all(label for _, label in pairs) and answer in values) or (
                    DEPENDENT.search(prompt) and not (context or code)):
                skipped += 1
                continue
            identifier = hashlib.sha256(f"{url.path}\0{prompt}".encode()).hexdigest()[:24]
            questions[identifier] = {
                "text": prompt, "choices": [label for _, label in pairs], "answer": values.index(answer),
                "explanation": explanation, "url": url.path + ("#quiz-title" if 'id="quiz-title"' in markup else ""),
                "theme": theme,
            }
            if context:
                questions[identifier]["context"] = context
            if code:
                questions[identifier]["code"] = unescape(TAG.sub("", code[1])).strip()
    return questions, skipped


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    state = json.loads(OUTPUT.read_text(encoding="utf-8"))
    pool, skipped = extract()
    if not pool:
        raise SystemExit("No usable lesson quizzes")
    ids = sorted(pool)
    existing = state["questions"]
    schedule = state["schedule"]
    if state["pool"] == ids and all(existing.get(key) == value for key, value in pool.items()):
        if all(key in existing for key in schedule.values()):
            print(f"Daily question pool: {len(ids)} eligible; {skipped} excluded")
            return
    if args.check:
        raise SystemExit("Daily question data is stale. Run scripts/build-daily-question-pool.py.")
    today = (datetime.now(timezone(timedelta(hours=9))).date() - datetime(1970, 1, 1).date()).days
    pinned = {int(day): key for day, key in schedule.items() if int(day) <= today}
    # Keep the full published question for locked slots, including choices and feedback.
    locked = {}
    for day, key in pinned.items():
        old = existing[key]
        if pool.get(key) != old:
            snapshot = "locked-" + str(day)
            locked[snapshot] = old
            pinned[day] = snapshot
    last = pinned.get(today)
    used = set(pinned.values())
    remaining = [key for key in ids if key not in used]
    for day in range(today, today + 730):
        if day in pinned:
            continue
        if not remaining:
            remaining = ids.copy()
        ordered = sorted(remaining, key=lambda key: hashlib.sha256(f"{day}:{key}".encode()).digest())
        key = next((key for key in ordered if key != last), ordered[0])
        pinned[day] = key
        last = key
        remaining.remove(key)
    state = {"questions": {**pool, **locked}, "schedule": pinned, "pool": ids}
    OUTPUT.write_text(json.dumps(state, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Daily question pool: {len(ids)} eligible; {skipped} excluded")


if __name__ == "__main__":
    main()
