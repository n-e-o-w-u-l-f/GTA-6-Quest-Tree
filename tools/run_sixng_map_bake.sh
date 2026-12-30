#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SIXNG_BIN_DIR="${SIXNG_BIN_DIR:-$HOME/.local/opt/SixNG-v0.58.1}"
SIXNG_GAME="${SIXNG_GAME:-}"
SIXNG_WORK="${SIXNG_WORK:-$REPO_ROOT/work/sixng}"
if [ -z "$SIXNG_GAME" ] || [ ! -d "$SIXNG_GAME" ]; then
  echo "BLOCKED: Set SIXNG_GAME to the directory containing the user's own GTA VI RPF archives." >&2
  exit 2
fi
SIXNG_GAME="$(cd "$SIXNG_GAME" && pwd)"
mkdir -p "$SIXNG_WORK"
SIXNG_WORK="$(cd "$SIXNG_WORK" && pwd)"
if [ ! -x "$SIXNG_BIN_DIR/sixng" ] || [ ! -x "$SIXNG_BIN_DIR/sixng-gui" ]; then
  echo "BLOCKED: Build SixNG first with tools/build_sixng_omarchy.sh." >&2
  exit 2
fi

export SIXNG_GAME SIXNG_WORK
SIXNG="$SIXNG_BIN_DIR/sixng"
SIXNG_GUI="$SIXNG_BIN_DIR/sixng-gui"

echo "Checking the user's local game archive folder..."
"$SIXNG" info --game "$SIXNG_GAME"

echo "Exporting world data (placements, collision, navmesh, roads, lights and interiors)..."
"$SIXNG" world all -o "$SIXNG_WORK/out"

required_placements="$SIXNG_WORK/out/placements/levels/index.jsonl"
if [ ! -s "$required_placements" ]; then
  echo "BLOCKED: SixNG world export did not create the required full placements index: $required_placements" >&2
  echo "The map baker cannot create a complete map without placements. Check the SixNG export log and game archives." >&2
  exit 3
fi

echo "Baking the local native map pyramid..."
"$SIXNG_GUI" --bake-map

baked_meta="$SIXNG_WORK/map/meta.json"
if [ ! -s "$baked_meta" ]; then
  echo "BLOCKED: SixNG map bake finished without a non-empty meta.json: $baked_meta" >&2
  echo "Inspect $SIXNG_WORK/map/bake.log for the map-bake error." >&2
  exit 3
fi

echo "Importing only local SixNG output into the private QuestTree work directory..."
cd "$REPO_ROOT"
python3 tools/import_sixng_map.py "$SIXNG_WORK/map" --output "$REPO_ROOT/work/gta6-map"
echo "SIXNG_MAP_IMPORT_OK"
