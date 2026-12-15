"""Regenerate and validate free lesson assets before a pull request."""

import argparse
from pathlib import Path
import subprocess
import sys


ROOT = Path(__file__).resolve().parents[1]
BUILDERS = ("build-library-footer.py", "build-materials-search.py", "build-related-materials.py", "build-daily-question-pool.py")


def run(script, *args, quiet=False):
    return subprocess.run(
        [sys.executable, str(ROOT / "scripts" / script), *args],
        cwd=ROOT,
        stdout=subprocess.DEVNULL if quiet else None,
        stderr=subprocess.DEVNULL if quiet else None,
    ).returncode


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base", help="Base commit for catalogue and syllabus validation")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--check", action="store_true", help="Validate without changing files")
    mode.add_argument("--check-generated", action="store_true", help="Validate generated files only")
    args = parser.parse_args()
    if not args.check_generated and not args.base:
        parser.error("--base is required unless --check-generated is used")

    if not (args.check or args.check_generated):
        for script in BUILDERS:
            if run(script, "--check", quiet=True) and run(script):
                return 1

    failed = False
    if not args.check_generated:
        failed = bool(run("check-materials.py", "--base", args.base))
    stale = False
    for script in BUILDERS:
        if run(script, "--check"):
            print(f"Generated-file check failed: {script}", file=sys.stderr)
            stale = True
    if stale:
        print(
            "Run python3 scripts/prepare-free-materials.py --base <base-commit> "
            "and include the generated changes in the same PR.",
            file=sys.stderr,
        )
    return int(failed or stale)


if __name__ == "__main__":
    sys.exit(main())
