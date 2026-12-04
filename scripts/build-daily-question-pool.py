"""Reuse selected, self-contained quiz forms from the lesson sources."""

import json
import re
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SITE = ROOT.parent
SELECTION = [
    ("it-passport/dhcp-dns", "PCがWi-Fiに接続したとき", "DHCPとDNS"),
    ("fe/stack-queue", "空のキューにA、B", "キュー"),
    ("it-passport/hash-vs-encryption", "注文ファイルの中身を", "ハッシュ化と暗号化"),
    ("it-passport/break-even", "ジュースの販売価格は1杯300円", "損益分岐点"),
    ("fe/bit-operations", "2つの4ビット列 1100 と 1010 を、同じ位置ごとにAND", "ビット演算"),
    ("it-passport/incident-problem", "ネットショップで決済が止まり", "インシデント管理"),
    ("fe/cache-hit", "1,000回のアクセスのうち", "キャッシュのヒット率"),
    ("it-passport/project-schedule", "写真撮影に4日", "プロジェクトの作業日程"),
    ("it-passport/normalization", "注文表の注文502には", "データベースの正規化"),
]


def extract_lesson(path, starts_with, theme):
    source = (SITE / "materials" / path / "index.html").read_text(encoding="utf-8")
    forms = re.findall(r"<form\b([^>]*\bdata-answer=[^>]*)>(.*?)</form>", source, re.S)
    matches = []
    for attributes, body in forms:
        legend = re.search(r"<legend>([^<]+)</legend>", body)
        if legend and unescape(legend[1]).startswith(starts_with):
            matches.append((attributes, body, unescape(legend[1])))
    if len(matches) != 1:
        raise ValueError(f"Cannot identify a unique quiz: {path}")
    attributes, body, prompt = matches[0]
    values_and_labels = re.findall(r'<label>\s*<input\b[^>]*\bvalue="([^"]+)"[^>]*>([^<]+)</label>', body)
    answer = re.search(r'\bdata-answer="([^"]+)"', attributes)[1]
    explanation = unescape(re.search(r'\bdata-correct="([^"]+)"', attributes)[1])
    values = [value for value, _ in values_and_labels]
    if len(values) < 2 or len(set(values)) != len(values) or answer not in values:
        raise ValueError(f"Invalid choices: {path}")
    return {
        "text": prompt,
        "choices": [unescape(label).strip() for _, label in values_and_labels],
        "answer": values.index(answer),
        "explanation": re.sub(r"^正解[。！!]\s*", "", explanation),
        "url": f"/materials/{path}/" + ('#quiz-title' if 'id="quiz-title"' in source else ''),
        "theme": theme,
    }


script = SITE / "assets" / "daily-question.js"
source = script.read_text(encoding="utf-8")
start = "    // BEGIN GENERATED QUESTIONS"
end = "    // END GENERATED QUESTIONS"
before, tail = source.split(start)
_, after = tail.split(end)
entries = [extract_lesson(*item) for item in SELECTION]
generated = "\n".join("    " + json.dumps(entry, ensure_ascii=False) + "," for entry in entries)
script.write_text(before + start + "\n" + generated + "\n" + end + after, encoding="utf-8")
print(f"Generated {len(entries)} questions")
