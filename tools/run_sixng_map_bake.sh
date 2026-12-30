#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SIXNG_SOURCE_DIR="${SIXNG_SOURCE_DIR:-$HOME/src/SixNG}"
SIXNG_GAME="${SIXNG_GAME:-}"
SIXNG_WORK="${SIXNG_WORK:-$REPO_ROOT/work/sixng}"
if [ -z "$SIXNG_GAME" ] || [ ! -d "$SIXNG_GAME" ]; then
  echo "BLOCKED: Set SIXNG_GAME to the directory containing the user's own GTA VI RPF archives." >&2
  exit 2
fi
if [ ! -d "$SIXNG_SOURCE_DIR" ]; then
  echo "BLOCKED: SixNG source checkout not found: $SIXNG_SOURCE_DIR" >&2
  exit 2
fi
SIXNG_SOURCE_DIR="$(cd "$SIXNG_SOURCE_DIR" && pwd)"
SIXNG_GAME="$(cd "$SIXNG_GAME" && pwd)"
mkdir -p "$SIXNG_WORK"
SIXNG_WORK="$(cd "$SIXNG_WORK" && pwd)"
if [ ! -x "$SIXNG_SOURCE_DIR/target/release/sixng" ] || [ ! -x "$SIXNG_SOURCE_DIR/target/release/sixng-gui" ]; then
  echo "BLOCKED: Build SixNG first with tools/build_sixng_omarchy.sh." >&2
  exit 2
fi

export SIXNG_GAME SIXNG_WORK
SIXNG="$SIXNG_SOURCE_DIR/target/release/sixng"
SIXNG_GUI="$SIXNG_SOURCE_DIR/target/release/sixng-gui"

echo "Checking the user's local game archive folder..."
"$SIXNG" info --game "$SIXNG_GAME"

echo "Exporting world data..."
"$SIXNG" world all -o "$SIXNG_WORK/out"

echo "Baking the local native map pyramid..."
cd "$SIXNG_SOURCE_DIR"
"$SIXNG_GUI" --bake-map

echo "Importing only local SixNG output into the private QuestTree work directory..."
cd "$REPO_ROOT"
python3 tools/import_sixng_map.py "$SIXNG_WORK/map" --output "$REPO_ROOT/work/gta6-map"
echo "SIXNG_MAP_IMPORT_OK"
