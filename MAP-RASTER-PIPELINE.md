# Leonida world map: own-game extraction and local tile import

## Source of truth

Use SixNG against the user's own GTA VI installation. SixNG is an external open-source extractor (GPL-3.0); this project does not vendor its code. Its map baker reads game-derived world exports and creates a native raster pyramid plus vector data. Do not download another website's map image or tile archive.

SixNG reference:
- Repository and usage: https://github.com/holdmysocks/SixNG
- Map baker source: https://github.com/holdmysocks/SixNG/blob/master/crates/sixng-gui/src/mapbake.rs
- SixNG states that extracted game data belongs under its local work directory and must not be committed to Git.

## Extraction on the machine with the user's own game files

1. Build or install SixNG for the local Windows machine and point its setup wizard to the user's own GTA VI game folder and a separate work folder.
2. Run the world-data export (the full export includes placements, batches, collision, navmesh, paths, lights, interiors and surfaces):

   sixng world all -o work/out

3. In the SixNG GUI, run Bake map (or run sixng-gui.exe --bake-map). It writes work/map/, including meta.json, tiles/, and vector outputs.
4. Keep the entire SixNG work directory local. Never commit game-derived tile images, extracted models, textures, or vector exports to the public QuestTree repository.

The SixNG map baker currently defines a rectangular world grid of 7,936 × 9,600 cells at 2 m per cell, i.e. 15,872 × 19,200 metres (portrait aspect ratio 0.8266667). Its pyramid has seven native levels, z0–z6; z6 is 2 m per pixel and each lower level halves the resolution. The metadata (meta.json) is authoritative; the importer does not hardcode these dimensions.

## Import into QuestTree's private work directory

Install Python 3 (no third-party Python packages required), then run from the QuestTree repository root:

   python tools/import_sixng_map.py "C:/path/to/SixNG/work/map"

The importer validates meta.json, each layer's tile grid, every PNG signature and 256 × 256 tile dimensions, and the per-layer tile counts. It copies only local SixNG output into work/gta6-map/, writes work/gta6-map/manifest.json, hashes the source metadata and imported tile set, and copies vector data into work/gta6-map/vectors/.

The browser app loads that local manifest and local PNG tiles. No map tiles are fetched from third-party websites. work/gta6-map/ is intentionally ignored by Git.

## Raster layers

The SixNG bake provides:
- terrain: hill-shaded top collision surface (the current base layer; not satellite photography);
- surfaces: inferred collision surface categories;
- buildings: building footprints from HD placements;
- navmesh: road and other navigation polygons;
- density: vegetation and prop instance density;
- gaps: texture-gap quality heatmap;
- lod: LOD/SLOD regions;
- water: water and no-collision cells.

The map UI displays terrain as its base and exposes the remaining raster layers as independent, initially disabled overlays.

## Satellite-style aerial imagery (still separate work)

The SixNG 2D terrain layer is game-derived terrain/hillshade, not a photorealistic satellite image. A genuine satellite-style presentation must be rendered from the user's own game geometry and material textures (for example with the SixNG Map 3D renderer) and then registered to the same RAGE world-space coordinates. Do not label the terrain layer as satellite imagery and do not substitute a community map image. The required local game installation and a connected machine are prerequisites for capturing and validating those high-resolution aerial crops.

## Coordinates

- Source coordinate system: RAGE world space, metres, Z-up.
- x increases east; y increases north.
- The top of the raster corresponds to y1; rows progress north to south.
- Map pins and routes store world-space x/y metres, not normalized poster pixels.
- The map adapter converts world coordinates using x0, y1, cellMeters, and maxZoom from the imported manifest.

## Current status

The app and importer are prepared for SixNG's native tile pyramid. No SixNG work/map/meta.json or game-derived tile set is present in the connected environment or the available Library files. The manifest therefore remains awaiting_source; no authentic game map is being fabricated.