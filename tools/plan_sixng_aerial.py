#!/usr/bin/env python3
"""Plan high-resolution near-nadir Map3D crops from a local SixNG map bake.
This creates a plan only; calibrate one crop before a full batch or mosaic.
"""
from __future__ import annotations
import argparse, json, math, os
from pathlib import Path

def make_plan(manifest_path: Path, output: Path, mpp_values: list[float], size: int, overlap: float, fov_deg: float, pitch_deg: float, sixng_gui: str) -> dict:
    manifest=json.loads(manifest_path.read_text(encoding="utf-8"))
    if manifest.get("status")!="ready" or manifest.get("source",{}).get("tool")!="SixNG":
        raise SystemExit("A ready local SixNG manifest is required.")
    world=manifest["world"]; x0=float(world["x0"]); y1=float(world["y1"])
    world_w=float(world["widthMeters"]); world_h=float(world["heightMeters"])
    if size<1024 or not 0<=overlap<0.4: raise SystemExit("Use screenshot size >= 1024 and overlap in [0, 0.4).")
    if not 80<pitch_deg<=88.8: raise SystemExit("Near-nadir pitch must be >80 and <=88.8 degrees (SixNG camera clamp).")
    sixng_gui=os.path.expandvars(os.path.expanduser(sixng_gui))
    fov=fov_deg*1.3; half=math.radians(fov/2); captures=[]
    for mpp in sorted(set(mpp_values),reverse=True):
        if mpp<=0: raise SystemExit("mpp must be positive.")
        zoom_delta=math.log2(2.0/mpp)
        if not math.isclose(zoom_delta,round(zoom_delta),abs_tol=1e-6):
            raise SystemExit(f"{mpp:g} m/px is not a native power-of-two step from SixNG's 2 m/px base.")
        zoom=manifest["maxZoom"]+int(round(zoom_delta))
        footprint=size*mpp; height=footprint/(2*math.tan(half)); step=footprint*(1-overlap)
        cols=max(1,math.ceil(world_w/step)); rows=max(1,math.ceil(world_h/step)); stage_dir=output/f"z{zoom}"
        for row in range(rows):
            cy=y1-(row+0.5)*(world_h/rows)
            for col in range(cols):
                cx=x0+(col+0.5)*(world_w/cols); image=stage_dir/f"crop_{row:03d}_{col:03d}.png"
                args=[sixng_gui,"--tab","map3d","--center",f"{cx:.3f},{cy:.3f}","--height",f"{height:.3f}","--yaw","0","--pitch",f"{pitch_deg:.2f}","--quality","ultra","--detail","1","--max-tex","8192","--tod","12","--no-clouds","--no-placed-lights","--no-windows","--size",f"{size}x{size}","--screenshot",str(image),"--exit"]
                captures.append({"zoom":zoom,"mpp":mpp,"row":row,"column":col,"centerWorld":{"x":cx,"y":cy},"estimatedFootprintMeters":footprint,"cameraHeightMeters":height,"image":str(image),"command":args})
    plan={"schemaVersion":1,"status":"planned_not_calibrated","source":"SixNG Map3D rendered from the user's own game files","world":{"x0":x0,"y1":y1,"widthMeters":world_w,"heightMeters":world_h},"camera":{"baseFovDegrees":fov_deg,"map3dProjectionMultiplier":1.3,"effectiveFovDegrees":fov,"pitchDegrees":pitch_deg,"size":[size,size],"overlap":overlap},"requirements":["Inspect and calibrate one crop before batch capture.","Do not mosaic until perspective and terrain parallax are corrected.","Do not advertise these crops as native zoom until all tiles are present and georeferenced."],"captures":captures,"captureCount":len(captures),"zoomLevels":sorted({item["zoom"] for item in captures})}
    output.parent.mkdir(parents=True,exist_ok=True); output.write_text(json.dumps(plan,indent=2)+"\n",encoding="utf-8")
    print(f"Planned {len(captures)} screenshots across zoom levels {plan['zoomLevels']}.")
    print("Status remains planned_not_calibrated; no screenshot or tile has been created.")
    print(f"Plan: {output}"); return plan

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--manifest",type=Path,default=Path("work/gta6-map/manifest.json"))
    parser.add_argument("--output",type=Path,default=Path("work/gta6-map/aerial-capture-plan.json"))
    parser.add_argument("--mpp",type=float,action="append",default=None,help="Native aerial resolution in m/px; default: 1.0 and 0.5")
    parser.add_argument("--size",type=int,default=4096); parser.add_argument("--overlap",type=float,default=0.10)
    parser.add_argument("--fov-deg",type=float,default=55.0); parser.add_argument("--pitch-deg",type=float,default=88.8)
    default_bin_dir = os.environ.get("SIXNG_BIN_DIR", str(Path.home()/".local/opt/SixNG-v0.58.1"))
    default_gui = os.environ.get("SIXNG_GUI", str(Path(default_bin_dir)/"sixng-gui"))
    parser.add_argument("--sixng-gui",default=default_gui)
    args=parser.parse_args(); make_plan(args.manifest,args.output,args.mpp or [1.0,0.5],args.size,args.overlap,args.fov_deg,args.pitch_deg,args.sixng_gui)
if __name__=="__main__": main()
