#!/usr/bin/env bash
# Builds dist/bono-chatgpt.zip for the ChatGPT Apps submission: the Agent
# Plugins manifest, its MCP config, every skill and the icons, zipped from
# the package root (not the folder).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/dist"
PKG="$OUT/chatgpt"

node "$ROOT/scripts/validate.mjs"

rm -rf "$PKG" "$OUT/bono-chatgpt.zip"
mkdir -p "$PKG/skills" "$PKG/assets"
cp "$ROOT/chatgpt/plugin.json" "$ROOT/chatgpt/mcp.json" "$PKG/"
cp -R "$ROOT/skills/." "$PKG/skills/"
cp -R "$ROOT/chatgpt/skills/." "$PKG/skills/"
cp "$ROOT/assets/logo.png" "$ROOT/assets/icon.png" "$PKG/assets/"

(cd "$PKG" && zip -qr "$OUT/bono-chatgpt.zip" plugin.json mcp.json skills assets)
unzip -l "$OUT/bono-chatgpt.zip"
echo "Built $OUT/bono-chatgpt.zip"
