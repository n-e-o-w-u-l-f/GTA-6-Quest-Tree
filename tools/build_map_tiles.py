#!/usr/bin/env python3
"""Build a local tile pyramid from an original high-resolution Leonida raster.
No network access, third-party map tiles, invented pixels, or upscaling.
"""
from __future__ import annotations
import argparse, hashlib, json, math
from pathlib import Path
TILE_SIZE = 256

def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()

def build(source: Path, output: Path, max_zoom: int | None = None) -> dict:
    try:
        from PIL import Image
    except ImportError as exc:
        raise SystemExit("Pillow fehlt: python -m pip install Pillow") from exc
    if not source.is_file():
        raise SystemExit(f"Quelldatei nicht gefunden: {source}")
    output.mkdir(parents=True, exist_ok=True)
    with Image.open(source) as opened:
        master = opened.convert("RGB")
    width, height = master.size
    if width < TILE_SIZE or height < TILE_SIZE:
        raise SystemExit("Originalquelle muss mindestens 256 × 256 Pixel besitzen.")
    native_max = max(0, min(25, math.floor(math.log2(min(width, height) / TILE_SIZE))))
    if max_zoom is None:
        max_zoom = native_max
    if max_zoom < 0 or max_zoom > native_max:
        raise SystemExit(f"Angeforderter Zoom würde hochskalieren. Native Grenze: {native_max}.")
    levels = []
    for zoom in range(max_zoom + 1):
        divisor = 2 ** (max_zoom - zoom)
        level_width, level_height = max(1, width // divisor), max(1, height // divisor)
        raster = master if divisor == 1 else master.resize((level_width, level_height), Image.Resampling.LANCZOS)
        folder = output / "assets" / "maps" / "tiles" / str(zoom)
        folder.mkdir(parents=True, exist_ok=True)
        tiles_x, tiles_y = math.ceil(level_width / TILE_SIZE), math.ceil(level_height / TILE_SIZE)
        for ty in range(tiles_y):
            for tx in range(tiles_x):
                box = (tx*TILE_SIZE, ty*TILE_SIZE, min((tx+1)*TILE_SIZE, level_width), min((ty+1)*TILE_SIZE, level_height))
                crop = raster.crop(box)
                tile = Image.new("RGB", (TILE_SIZE, TILE_SIZE), (8, 11, 27))
                tile.paste(crop, (0, 0))
                tile.save(folder / f"{tx}_{ty}.webp", "WEBP", quality=92, method=6)
        levels.append({"zoom":zoom,"width":level_width,"height":level_height,"tileSize":TILE_SIZE,"tilesX":tiles_x,"tilesY":tiles_y,"path":f"./assets/maps/tiles/{zoom}/"})
    manifest = {"schemaVersion":1,"status":"ready","source":{"filename":source.name,"sha256":sha256(source),"ingestion":"original-game-raster"},"width":width,"height":height,"aspectRatio":width/height,"maxZoom":max_zoom,"tileSize":TILE_SIZE,"coordinateSystem":"native-source-pixels-at-max-zoom","levels":levels}
    target = output / "data" / "map-tile-manifest.json"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(manifest, indent=2)+"\n", encoding="utf-8")
    print(f"{len(levels)} native Zoomstufen · {sum(x['tilesX']*x['tilesY'] for x in levels)} Kacheln")
    print(f"Original: {width} × {height} · Seitenverhältnis {width/height:.6f} · max. nativer Zoom {max_zoom}")
    print(f"Manifest: {target}")
    return manifest

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source",type=Path)
    parser.add_argument("--output",type=Path,default=Path("."))
    parser.add_argument("--max-zoom",type=int,default=None)
    args=parser.parse_args()
    build(args.source,args.output,args.max_zoom)
if __name__=="__main__":
    main()
