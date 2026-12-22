#!/usr/bin/env bash
# Regenerates docs/BUILD_GUIDE.pdf from docs/BUILD_GUIDE.md.
# Needs: Node (npx downloads `marked` on first run) and Google Chrome/Chromium.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/docs/BUILD_GUIDE.md"
OUT="$ROOT/docs/BUILD_GUIDE.pdf"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

CHROME="$(command -v google-chrome || command -v chromium || command -v chromium-browser || true)"
[ -n "$CHROME" ] || { echo "Chrome/Chromium not found" >&2; exit 1; }

BODY="$(npx --yes marked@15 --gfm -i "$SRC")"

cat > "$TMP/guide.html" <<HTML
<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<title>How the Redeat Kebede Portfolio Is Built</title>
<style>
  @page { size: A4; margin: 18mm 16mm 20mm; }
  :root { --plum:#17122B; --orchid:#7B3FE4; --gold:#8f6205; --line:#E6DFD3; --muted:#5B5470; }
  body { font: 10.5pt/1.55 -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; color: var(--plum); }
  h1 { font-size: 24pt; margin: 0 0 6pt; padding-bottom: 8pt; border-bottom: 3px solid; border-image: linear-gradient(90deg,#A66CFF,#F5B841) 1; }
  h2 { font-size: 15pt; color: var(--orchid); margin: 20pt 0 6pt; page-break-after: avoid; }
  h3 { font-size: 12pt; margin: 14pt 0 4pt; page-break-after: avoid; }
  a { color: var(--orchid); text-decoration: none; }
  code { font: 9pt "JetBrains Mono", "DejaVu Sans Mono", Menlo, monospace; background: #F4EFE6; padding: 1px 4px; border-radius: 3px; }
  pre { background: #17122B; color: #F3EEFF; padding: 10pt 12pt; border-radius: 6px; font-size: 8.6pt; line-height: 1.45; white-space: pre-wrap; }
  pre code { background: none; color: inherit; padding: 0; }
  table { border-collapse: collapse; width: 100%; margin: 8pt 0 12pt; font-size: 9.4pt; }
  tr { page-break-inside: avoid; }
  th, td { border: 1px solid var(--line); padding: 5pt 7pt; text-align: left; vertical-align: top; }
  th { background: #F4EFE6; }
  hr { border: 0; border-top: 1px solid var(--line); margin: 16pt 0; }
  strong { color: #2A1F4A; }
  li { margin: 2pt 0; }
</style></head>
<body>
$BODY
</body></html>
HTML

"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$OUT" "file://$TMP/guide.html" 2>/dev/null

# Document metadata (Chrome only sets the title). pdf-lib is installed into the
# temp folder, so the project's dependencies are untouched.
npm install --silent --no-save --prefix "$TMP" pdf-lib@1 >/dev/null 2>&1
cat > "$TMP/meta.mjs" <<'JS'
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(process.env.TMP_DIR + "/");
const { PDFDocument } = require("pdf-lib");
const file = process.argv[2];
const pdf = await PDFDocument.load(readFileSync(file));
pdf.setTitle("How the Redeat Kebede Portfolio Is Built");
pdf.setAuthor("Redeat Kebede");
pdf.setSubject("Build guide: tools, architecture, SEO and deployment of the Redeat Kebede portfolio (Next.js 16, React 19, Tailwind CSS 4, Vercel)");
pdf.setKeywords(["Redeat Kebede", "portfolio", "Next.js", "React", "Tailwind CSS", "SEO", "Vercel", "build guide"]);
pdf.setCreator("scripts/build-docs-pdf.sh (Markdown → HTML → headless Chrome)");
pdf.setProducer("Chrome + pdf-lib");
pdf.setLanguage("en-US");
writeFileSync(file, await pdf.save());
JS
TMP_DIR="$TMP" node "$TMP/meta.mjs" "$OUT"
echo "Wrote $OUT"
