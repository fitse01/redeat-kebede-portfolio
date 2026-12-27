#!/usr/bin/env bash
# Exports scripts/cv/resume.html to public/cv/RedeatKebede-CV.pdf (one US Letter page).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="$(command -v google-chrome || command -v chromium || command -v chromium-browser)"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$ROOT/public/cv/RedeatKebede-CV.pdf" "file://$ROOT/scripts/cv/resume.html" >/dev/null 2>&1
echo "public/cv/RedeatKebede-CV.pdf"
