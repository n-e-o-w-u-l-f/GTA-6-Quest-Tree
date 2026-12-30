#!/usr/bin/env python3
"""Import locally baked SixNG map tiles into the QuestTree's private work area.

This script reads SixNG output from the user's own GTA VI installation. It
never downloads map imagery and never writes game-derived assets into Git.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import math
import re
import shutil
import struct
from pathlib import Path

TILE_SIZE = 256
TILE_NAME = re.compile(r"^(\d+)_(\d+)\.png$")
VECTOR_FILES = (
    "roads.json", "junctions.json", "lights.bin", "entities.bin",
    "strings.json", "interiors.json", "heights_8m.bin",
)


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def png_dimensions(path: Path) -> tuple[int, int]:
    with path.open("rb") as stream:
        header = stream.read(24)
    if len(header) != 24 or header[:8] != b"\x89PNG\r\n\x1a\n" or header[12:16] != b"IHDR":
        raise ValueError(f"Not a valid PNG tile: {path}")
    return struct.unpack(">II", header[16:24])


def import_sixng(source: Path, output: Path, tile_base_url: str) -> dict:
    meta_path = source / "meta.json"
    if not meta_path.is_file():
        raise SystemExit(f"SixNG meta.json missing: {meta_path}")
    meta_bytes = meta_path.read_bytes()
    meta = json.loads(meta_bytes)
    required = ("x0", "y1", "cell_m", "w", "h", "tile", "zmax", "layers", "tiles")
    missing = [key for key in required if key not in meta]
    if missing:
        raise SystemExit(f"SixNG meta.json missing fields: {', '.join(missing)}")
    if meta["tile"] != TILE_SIZE:
        raise SystemExit(f"Unsupported SixNG tile size {meta['tile']}; expected {TILE_SIZE}.")
    width, height, max_zoom = int(meta["w"]), int(meta["h"]), int(meta["zmax"])
    cell_m = float(meta["cell_m"])
    if width <= 0 or height <= 0 or not 0 <= max_zoom <= 25 or cell_m <= 0:
        raise SystemExit("Invalid SixNG world dimensions or zoom range.")
    layer_specs = meta["layers"]
    if not isinstance(layer_specs, list):
        raise SystemExit("SixNG layers must be a list.")
    layer_names = [item.get("name") for item in layer_specs if isinstance(item, dict)]
    if "terrain" not in layer_names:
        raise SystemExit("SixNG output has no terrain base layer.")
    if not tile_base_url.startswith("./work/") or ".." in Path(tile_base_url).parts:
        raise SystemExit("Tile base URL must remain inside the private work/ directory.")

    output.mkdir(parents=True, exist_ok=True)
    tiles_out = output / "tiles"
    if tiles_out.exists():
        shutil.rmtree(tiles_out)
    tiles_out.mkdir(parents=True)
    aggregate = hashlib.sha256()
    levels = []
    counts: dict[str, int] = {}

    for zoom in range(max_zoom + 1):
        divisor = 2 ** (max_zoom - zoom)
        level_width = math.ceil(width / divisor)
        level_height = math.ceil(height / divisor)
        tiles_x = math.ceil(level_width / TILE_SIZE)
        tiles_y = math.ceil(level_height / TILE_SIZE)
        levels.append({
            "zoom": zoom, "width": level_width, "height": level_height,
            "tileSize": TILE_SIZE, "tilesX": tiles_x, "tilesY": tiles_y,
        })

    for layer in layer_specs:
        name = layer["name"]
        if not isinstance(name, str) or not re.fullmatch(r"[a-z0-9_-]+", name):
            raise SystemExit(f"Unsafe SixNG layer name: {name!r}")
        copied = 0
        layer_out = tiles_out / name
        for zoom, level in enumerate(levels):
            layer_dir = source / "tiles" / name / str(zoom)
            if not layer_dir.exists():
                continue
            for tile_path in sorted(layer_dir.glob("*.png")):
                match = TILE_NAME.fullmatch(tile_path.name)
                if not match:
                    raise SystemExit(f"Unexpected SixNG tile filename: {tile_path}")
                x, y = map(int, match.groups())
                if x >= level["tilesX"] or y >= level["tilesY"]:
                    raise SystemExit(f"Tile outside declared grid: {tile_path}")
                if png_dimensions(tile_path) != (TILE_SIZE, TILE_SIZE):
                    raise SystemExit(f"Tile is not {TILE_SIZE} × {TILE_SIZE}: {tile_path}")
                target_dir = layer_out / str(zoom)
                target_dir.mkdir(parents=True, exist_ok=True)
                target = target_dir / tile_path.name
                shutil.copy2(tile_path, target)
                aggregate.update(f"{name}/{zoom}/{tile_path.name}\0".encode())
                with target.open("rb") as stream:
                    for chunk in iter(lambda: stream.read(1024 * 1024), b""):
                        aggregate.update(chunk)
                copied += 1
        expected = meta["tiles"].get(name)
        if expected is not None and copied != int(expected):
            raise SystemExit(f"Tile count mismatch for {name}: SixNG meta={expected}, copied={copied}")
        counts[name] = copied

    if counts.get("terrain", 0) == 0:
        raise SystemExit("No terrain tiles were found in the SixNG bake.")

    vectors_out = output / "vectors"
    vectors_out.mkdir(parents=True, exist_ok=True)
    copied_vectors = []
    for filename in VECTOR_FILES:
        candidate = source / filename
        if candidate.is_file():
            shutil.copy2(candidate, vectors_out / filename)
            copied_vectors.append(filename)

    manifest = {
        "schemaVersion": 2,
        "status": "ready",
        "source": {
            "tool": "SixNG",
            "metaSha256": hashlib.sha256(meta_bytes).hexdigest(),
            "tileSetSha256": aggregate.hexdigest(),
            "sourceMeta": "SixNG work/map/meta.json",
        },
        "width": width,
        "height": height,
        "maxZoom": max_zoom,
        "tileSize": TILE_SIZE,
        "tileBaseUrl": tile_base_url.rstrip("/"),
        "world": {
            "x0": float(meta["x0"]),
            "y1": float(meta["y1"]),
            "cellMeters": cell_m,
            "sourceCellMeters": cell_m,
            "widthMeters": width * cell_m,
            "heightMeters": height * cell_m,
            "coordinateSystem": meta.get("coordinate_system", "RAGE world space, Z-up, metres; rows north to south"),
        },
        "layers": [
            {"name": item["name"], "description": item.get("desc", ""), "minZoom": 0, "maxNativeZoom": max_zoom}
            for item in layer_specs
        ],
        "levels": levels,
        "tileCounts": counts,
        "vectors": copied_vectors,
    }
    manifest_path = output / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"Imported SixNG map: {len(levels)} native zoom levels, {sum(counts.values())} PNG tiles.")
    print(f"World: {width * cell_m:.0f} m × {height * cell_m:.0f} m; aspect ratio {width / height:.6f}.")
    print(f"Maximum native zoom: {max_zoom}; top level cell size: {cell_m:g} m/px.")
    print(f"Game-derived output remains private under: {output}")
    print(f"Manifest: {manifest_path}")
    return manifest


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sixng_map", type=Path, help="SixNG work/map directory containing meta.json and tiles/")
    parser.add_argument("--output", type=Path, default=Path("work/gta6-map"))
    parser.add_argument("--tile-base-url", default="./work/gta6-map/tiles")
    args = parser.parse_args()
    import_sixng(args.sixng_map, args.output, args.tile_base_url)


if __name__ == "__main__":
    main()
