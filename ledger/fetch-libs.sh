#!/usr/bin/env bash
# Bundles the web libraries into the app so it works offline.
set -euo pipefail
cd "$(dirname "$0")/app/src/main/assets"
mkdir -p lib
grep -o '<script src="https://[^"]*"' index.html | cut -d'"' -f2 | while read -r url; do
  name=$(basename "$url")
  [[ $url == *supabase-js* ]] && name=supabase.js
  curl -fsSL "$url" -o "lib/$name"
  sed -i "s#$url#lib/$name#" index.html
done
