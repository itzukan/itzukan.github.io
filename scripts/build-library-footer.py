"""Build the common footer and require the shared header on every lesson."""
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
footer = Path(__file__).with_name("library-footer.html").read_text("utf8").strip()
failed = False
for path in sorted((root / "materials").rglob("*.html")):
    page = path.read_text("utf8")
    for token in ("data-library-header", "/assets/materials-header.js", "/assets/materials-header.css", "</body>"):
        if page.count(token) != 1:
            print(path, "missing or duplicate", token)
            failed = True
    clean = re.sub(r'<footer class="materials-footer">.*?</footer>\n?', "", page, flags=re.S)
    if re.search(r"<footer\b", clean):
        print(path, "Move lesson-specific links to data-lesson-links")
        failed = True
        continue
    updated = clean.replace("</body>", footer + "\n</body>")
    if updated != page:
        if "--check" in sys.argv:
            print(path, "stale footer")
            failed = True
        else:
            path.write_text(updated, "utf8")
sys.exit(int(failed))
