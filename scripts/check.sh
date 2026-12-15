#!/bin/sh
# The one local check for this repository: run it before every push and release.
# Shared Obsidian plugin checks first (manifest, npm ci, build, tests, lint,
# bundle and privacy scans), then the type check the build skips and the
# repository's own Community preflight.
set -eu
cd "$(dirname "$0")/.."
sh scripts/check-obsidian.sh "$@"
echo "==> Type check"
npm run typecheck
echo "==> Community preflight"
npm run community:check
echo "All checks passed."
