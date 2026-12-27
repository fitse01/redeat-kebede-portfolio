#!/usr/bin/env bash
# Renders the project cover mockups in scripts/covers/*.html to public/images/work/*.png
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="$(command -v google-chrome || command -v chromium || command -v chromium-browser)"
mkdir -p "$ROOT/public/images/work"
for f in "$ROOT"/scripts/covers/[!_]*.html; do
  name="$(basename "$f" .html)"
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --window-size=1600,1000 \
    --screenshot="$ROOT/public/images/work/$name.png" "file://$f" >/dev/null 2>&1
  echo "public/images/work/$name.png"
done
