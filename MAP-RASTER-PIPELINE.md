# Leonida world map: own-game extraction, native zooms and aerial rendering

## Source of truth

Use SixNG against the user's own GTA VI installation. SixNG is an external open-source extractor (GPL-3.0); this project does not vendor its code. Its map baker reads game-derived world exports and creates a native raster pyramid plus vector data. Do not download another website's map image or tile archive.

References:
- SixNG repository and setup/build notes: https://github.com/holdmysocks/SixNG
- Map baker source: https://github.com/holdmysocks/SixNG/blob/master/crates/sixng-gui/src/mapbake.rs
- Map3D camera/projection source: https://github.com/holdmysocks/SixNG/blob/master/crates/sixng-gui/src/map3d.rs
- Camera pitch and view source: https://github.com/holdmysocks/SixNG/blob/master/crates/sixng-gui/src/render3d.rs
- SixNG states extracted game data belongs in its local work directory and must not be committed to Git.

## Execution machine: Omarchy

Omarchy is the designated primary executor for this project. Do not route extraction to BMAX as a fallback. The SixNG README documents Windows and macOS builds but does not list Linux as a supported platform; its GUI dependencies do include WGPU, X11 and Wayland. Linux compatibility must therefore be verified by an actual build on Omarchy, not assumed.

Build the CLI and GUI from an existing SixNG source checkout:

   SIXNG_SOURCE_DIR=$HOME/src/SixNG tools/build_sixng_omarchy.sh

The script uses Rust 1.85+ and builds without optional Opus playback/export. It deliberately does not clone code or access game files on its own.

## Extract from the user's own game files

Set the environment variables on Omarchy:

   export SIXNG_SOURCE_DIR=$HOME/src/SixNG
   export SIXNG_GAME=/path/to/the/users/own/GTA-VI-game-folder
   export SIXNG_WORK=$PWD/work/sixng

Then run:

   tools/run_sixng_map_bake.sh

The script checks the game folder with SixNG, exports world data with sixng world all, invokes the SixNG map baker, and imports the local work/map output into QuestTree's private work/gta6-map directory.

SixNG output includes meta.json, tile layers and vector data. The importer validates dimensions, the tile grid, PNG signatures, 256 × 256 tile dimensions and per-layer tile counts. It hashes the metadata and imported tile set. It copies roads, junctions, lights, entities, strings, interiors and height-grid outputs when present.

## Native terrain pyramid

The current SixNG map baker defines a rectangular world grid of 7,936 × 9,600 cells at 2 m per cell, i.e. 15,872 × 19,200 metres (portrait aspect ratio 0.8266667). The pyramid has seven native levels, z0–z6; z6 is 2 m per pixel and each lower level halves the resolution. The importer reads the actual meta.json values; these documented dimensions are not hardcoded.

Layers: terrain (hill-shaded top collision surface), surfaces, buildings, navmesh, vegetation/prop density, texture gaps, LOD regions and water/no-collision cells. Terrain is a game-derived hillshade, not satellite photography.

## Higher-resolution aerial stages

The requested satellite-style map must be rendered from the user's own game geometry and material textures. It must not be replaced with a community map image. The pipeline prepares two additional target resolutions beyond SixNG's z6 terrain source:
- z7: 1.0 m per pixel;
- z8: 0.5 m per pixel.

Generate a capture plan:

   python3 tools/plan_sixng_aerial.py

The default plan uses 4,096 × 4,096 Map3D screenshots, 10% overlap, near-nadir pitch 88.8 degrees, noon lighting, clouds disabled and placed lights disabled. It uses the Map3D projection's 55-degree camera FOV multiplied by 1.3 and plans 129 crops across z7 and z8. These are estimated footprints, not verified georeferencing.

IMPORTANT: The plan does not take screenshots. First capture and inspect one crop on Omarchy. Calibrate its actual world footprint, camera projection and terrain parallax. Then capture the batch and orthorectify/stitch it into a full-world mosaic whose bounds and pixel dimensions exactly match the SixNG world metadata.

Install Pillow on Omarchy for the tile conversion step:

   python3 -m pip install --user Pillow

Only after the mosaic is verified, create the local aerial tile pyramid:

   python3 tools/add_aerial_mosaic.py work/gta6-map/aerial/Leonida-orthorectified.png --mpp 0.5 --registration-verified

The mosaic importer refuses to run without the explicit registration flag and exact full-world dimensions. It creates an independent aerial tile set for every zoom level z0–z8, extends the manifest, and keeps the original SixNG layers at their true maxNativeZoom z6. The map UI can then show aerial as a default-on overlay while terrain and other game-derived layers remain independently selectable.

Do not set the registration flag until the mosaic has actually been calibrated and orthorectified. The screenshot plan is not itself a map.

## Private data handling

SixNG output contains copyrighted game-derived data. Keep the SixNG work folder and QuestTree work/gta6-map directory local and ignored by Git. Do not upload extracted map tiles, models, textures or vector data to the public repository. The public repository contains only the importer, tile schemas, app code, tests and documentation.

## Coordinates

- Source coordinate system: RAGE world space, metres, Z-up.
- x increases east; y increases north.
- The top raster row corresponds to y1; rows progress north to south.
- Pins, routes and zones store x/y in world metres.
- The browser adapter converts coordinates using x0, y1, cellMeters and maxZoom from the imported manifest.

## Current status

The SixNG importer, local-only map viewer, Omarchy build/run scripts, aerial capture planner and verified-mosaic tile builder are committed. No connected Omarchy executor, SixNG work/map/meta.json or local game-derived tile set is currently available to this session. Linux build support, real map extraction, screenshot calibration, orthorectification and actual z7/z8 imagery remain unverified. The manifest therefore remains awaiting_source.