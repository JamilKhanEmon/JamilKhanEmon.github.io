#!/usr/bin/env bash
set -euo pipefail

if [ $# -lt 1 ]; then
  echo "Usage: ./update-cv.sh /path/to/your-updated-cv.pdf"
  exit 1
fi

SRC_PDF="$1"
if [ ! -f "$SRC_PDF" ]; then
  echo "Error: File not found: $SRC_PDF"
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cp "$SRC_PDF" "$SCRIPT_DIR/public/jamil_khan.pdf"
cp "$SRC_PDF" "$SCRIPT_DIR/public/resume.pdf"

cd "$SCRIPT_DIR"
git add public/jamil_khan.pdf public/resume.pdf
git commit -m "Update downloadable CV PDF"
git push origin main

echo "Done! Your new CV is deploying live to https://jamilkhanemon.github.io/jamil_khan.pdf"
