"""List recently added, currently published catalogue pages from main history."""

import argparse
import json
from pathlib import Path
import subprocess


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("output", type=Path)
    args = parser.parse_args()

    root = Path(__file__).resolve().parents[1]
    catalogue = json.loads((root / "assets/materials-search-index.json").read_text(encoding="utf-8"))
    published = {row["path"].lstrip("/") + "index.html": row["path"] for row in catalogue}
    added = subprocess.check_output(
        [
            "git", "log", "--first-parent", "--reverse", "--diff-filter=A", "--no-renames",
            "--format=", "--name-only", "--", "materials/**/index.html",
        ],
        cwd=root,
        text=True,
        encoding="utf-8",
    )
    first_publications = dict.fromkeys(published[file] for file in added.splitlines() if file in published)
    paths = list(reversed(first_publications))
    if not paths:
        raise SystemExit("No published catalogue pages found in main history")
    args.output.write_text(json.dumps({"paths": paths[:8]}, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
