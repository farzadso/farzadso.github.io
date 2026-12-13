#!/usr/bin/env bash
# Renders scripts/og/card.html to public/og.png with headless Chrome.
# Run after changing the card: ./scripts/og/build.sh
set -euo pipefail

root="$(cd "$(dirname "$0")/../.." && pwd)"
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

if [ ! -x "$chrome" ]; then
  echo "Google Chrome not found at $chrome" >&2
  exit 1
fi

"$chrome" --headless --disable-gpu --hide-scrollbars \
  --window-size=1200,630 \
  --virtual-time-budget=6000 \
  --screenshot="$root/public/og.png" \
  "file://$root/scripts/og/card.html" 2>/dev/null

echo "Wrote public/og.png"
