#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 1 ]]; then
  cat <<'USAGE'
Usage: scripts/publish_to_github.sh <github-user>/<repo> [branch]

This helper will push the current project to the specified GitHub repository
and branch (default: main). Run it from the project root after logging in with
`gh auth login` or setting up your HTTPS credentials.
USAGE
  exit 1
fi

REPO_SLUG="$1"
BRANCH="${2:-main}"
REMOTE_URL="https://github.com/${REPO_SLUG}.git"

if [[ ! -d .git ]]; then
  echo "Initializing a new git repository..."
  git init
fi

CURRENT_BRANCH="$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "")"
if [[ "$CURRENT_BRANCH" != "$BRANCH" ]]; then
  echo "Checking out branch '$BRANCH'..."
  git checkout -B "$BRANCH"
fi

git add -A
if git diff --cached --quiet; then
  echo "No new changes detected—nothing to commit."
else
  COMMIT_MSG="Publish static site"
  echo "Committing changes with message: $COMMIT_MSG"
  git commit -m "$COMMIT_MSG"
fi

if git remote get-url origin >/dev/null 2>&1; then
  echo "Updating origin remote to $REMOTE_URL"
  git remote set-url origin "$REMOTE_URL"
else
  echo "Adding origin remote pointing to $REMOTE_URL"
  git remote add origin "$REMOTE_URL"
fi

echo "Pushing to $REMOTE_URL (branch $BRANCH)..."
git push -u origin "$BRANCH"

echo "Done. Visit https://github.com/${REPO_SLUG} to enable GitHub Pages if desired."
