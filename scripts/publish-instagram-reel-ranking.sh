#!/usr/bin/env bash
set -euo pipefail
python3 -m json.tool "$1" >/dev/null
branch=instagram-ranking-data
if git ls-remote --exit-code --heads origin "$branch" >/dev/null; then
  git fetch origin "refs/heads/$branch"
  git switch --detach FETCH_HEAD
else
  test "$?" -eq 2
  git switch --orphan "$branch"
fi
cp "$1" instagram-reel-ranking.json
git add -- instagram-reel-ranking.json
if git diff --cached --quiet; then
  exit 0
fi
git -c user.name='github-actions[bot]' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' commit -m 'Update Instagram Reel ranking'
git push origin "HEAD:refs/heads/$branch"
