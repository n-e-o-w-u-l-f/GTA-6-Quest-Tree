#!/usr/bin/env python3
"""Tile a verified, orthorectified Map3D aerial mosaic into native zoom levels.

The input must already cover the exact SixNG world bounds and be georeferenced.
This tool does not stitch perspective screenshots or invent missing detail.
"""
from __future__ import annotations
import argparse, hashlib, json, math
from pathlib import Path
from PIL import Image

TILE_SIZE=256

def sha256_file(path: Path) -> str:
    digest=hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda:stream.read(1024*1024),b""): digest.update(chunk)
    return digest.hexdigest()

def add_aerial(mosaic: Path, manifest_path: Path, tiles_dir: Path, mpp: float, registration_verified: bool) -> dict:
    if not registration_verified:
        raise SystemExit("Refusing unverified screenshot mosaics. Re-run only after orthorectification and world-bound registration.")
    if not mosaic.is_file() or not manifest_path.is_file():
        raise SystemExit("Mosaic or local SixNG manifest not found.")
    manifest=json.loads(manifest_path.read_text(encoding="utf-8"))
    if manifest.get("status")!="ready" or manifest.get("source",{}).get("tool")!="SixNG":
        raise SystemExit("A ready SixNG manifest is required.")
    world=manifest["world"]
    current_mpp=float(world["cellMeters"])
    if mpp<=0 or mpp>=current_mpp:
        raise SystemExit(f"Aerial source must be higher resolution than current {current_mpp:g} m/px terrain.")
    delta=math.log2(current_mpp/mpp)
    if not math.isclose(delta,round(delta),abs_tol=1e-6):
        raise SystemExit("Aerial m/px must be an exact power-of-two refinement of the current native resolution.")
    new_zoom=int(manifest["maxZoom"]+round(delta))
    if new_zoom>25: raise SystemExit("Maximum supported native zoom is 25.")
    expected_width=round(float(world["widthMeters"])/mpp)
    expected_height=round(float(world["heightMeters"])/mpp)
    with Image.open(mosaic) as opened:
        image=opened.convert("RGB")
    if image.size!=(expected_width,expected_height):
        raise SystemExit(f"Mosaic size {image.width} × {image.height} does not match registered world extent {expected_width} × {expected_height} at {mpp:g} m/px.")
    aerial_dir=tiles_dir/"aerial"
    if aerial_dir.exists():
        import shutil
        shutil.rmtree(aerial_dir)
    levels=[]
    for zoom in range(new_zoom+1):
        divisor=2**(new_zoom-zoom)
        width=math.ceil(expected_width/divisor)
        height=math.ceil(expected_height/divisor)
        raster=image if divisor==1 else image.resize((width,height),Image.Resampling.LANCZOS)
        tiles_x=math.ceil(width/TILE_SIZE); tiles_y=math.ceil(height/TILE_SIZE)
        folder=aerial_dir/str(zoom); folder.mkdir(parents=True,exist_ok=True)
        for ty in range(tiles_y):
            for tx in range(tiles_x):
                left,top=tx*TILE_SIZE,ty*TILE_SIZE
                crop=raster.crop((left,top,min(left+TILE_SIZE,width),min(top+TILE_SIZE,height)))
                tile=Image.new("RGB",(TILE_SIZE,TILE_SIZE),(8,11,27)); tile.paste(crop,(0,0))
                tile.save(folder/f"{tx}_{ty}.png","PNG",optimize=True)
        levels.append({"zoom":zoom,"width":width,"height":height,"tileSize":TILE_SIZE,"tilesX":tiles_x,"tilesY":tiles_y})
    manifest["width"]=expected_width
    manifest["height"]=expected_height
    manifest["maxZoom"]=new_zoom
    world["sourceCellMeters"]=world.get("sourceCellMeters",current_mpp)
    world["cellMeters"]=mpp
    manifest["layers"]=[layer for layer in manifest["layers"] if layer["name"]!="aerial"]
    manifest["layers"].append({"name":"aerial","description":"Orthorectified Map3D render from the user's own game files","minZoom":0,"maxNativeZoom":new_zoom})
    manifest["levels"]=levels
    manifest.setdefault("source",{})["aerialMosaic"]={
        "filename":mosaic.name,"sha256":sha256_file(mosaic),"metersPerPixel":mpp,
        "width":expected_width,"height":expected_height,"registration":"user-verified-orthorectified"
    }
    manifest_path.write_text(json.dumps(manifest,indent=2)+"\n",encoding="utf-8")
    print(f"Aerial pyramid added: z0–z{new_zoom}, {expected_width} × {expected_height} px at {mpp:g} m/px.")
    print("The terrain and other SixNG layers retain their original maxNativeZoom; aerial owns every level.")
    return manifest

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mosaic",type=Path)
    parser.add_argument("--manifest",type=Path,default=Path("work/gta6-map/manifest.json"))
    parser.add_argument("--tiles-dir",type=Path,default=Path("work/gta6-map/tiles"))
    parser.add_argument("--mpp",type=float,required=True)
    parser.add_argument("--registration-verified",action="store_true")
    args=parser.parse_args()
    add_aerial(args.mosaic,args.manifest,args.tiles_dir,args.mpp,args.registration_verified)
if __name__=="__main__": main()
