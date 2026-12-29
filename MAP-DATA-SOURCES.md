# Leonida map data sources and attribution

## Primary Leonida raster

The map viewer loads the Z0–Z6 daytime raster tiles from the public GTADB repository:

- Tile root: https://github.com/rolux/gtadb.org/tree/main/maps/tiles/6/day
- Tile URL layout: `{z}/{z},{y},{x}.jpg`
- Coordinate system and tile bounds: aligned to the documented GTADB / NoManPlay CRS.Simple grid.
- Tile coverage is clamped to the published Z0–Z6 ranges in `map-core.js`; out-of-range tiles are not requested.
- Native source resolution ends at Z6. Zoom beyond Z6 is an interpolation/upscale, not additional source detail.

Preferred attribution required by the source:
> GTA VI Map Tiles (CC BY 4.0) — https://map.gtadb.org

This project displays the attribution in the map footer and links to the [Creative Commons Attribution 4.0 International license](https://creativecommons.org/licenses/by/4.0/).

The raster tiles and landmark data are licensed by GTADB.ORG and contributors under CC BY 4.0 unless otherwise stated. The current viewer consumes the remote tiles and does not mirror them into this repository.

## Florida satellite imagery reference

The optional Florida reference panel uses Esri World Imagery:

- Service: https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer
- Attribution displayed in the panel: Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community.

This is real-world Florida imagery and is deliberately kept in a separate map panel. It is not georeferenced to Leonida, is not overlaid on the fictional game world, and must not be presented as a true satellite image of Leonida. It is a visual reference for vegetation, wetlands, water, islands and coastal patterns only.

## Data integrity and current limitations

- The full Leonida overview opens at zoom 0.
- Five additional user-facing zoom stops are provided at levels 1–5.
- The source also contains native levels 6 and 7.5; level 7.5 is beyond native source resolution and is clearly labeled as upscale.
- The existing quest graph has no verified map coordinates for its 232 nodes. The map therefore does not invent mission or POI markers. The quest network remains available from the navigation.
- The repository's existing bathymetry pipeline remains blocked until the required local game archives are available. See [BATHYMETRY.md](./BATHYMETRY.md).


## Dialogue unlock conditions and spatial evidence

`data/map-evidence.js` derives one map-research record for every condition in the normalized `data/dialogue-index.js` evidence records. The Quest Tree's dialogue panel links to `map.html?evidence=<evidence-id>`, which opens the matching map inspector and displays:

- Individual condition types and their evidence status.
- AND / OR condition groups.
- Trigger / start-location references, when present in the source record.
- Source URL and evidence summary.
- A map jump only when a verified coordinate is registered.

`MAP_EVIDENCE_LOCATIONS` is the explicit coordinate registry. It is intentionally empty until a location is verified against game-map geometry. A textual place name or mission start location is not silently treated as an NPC spawn coordinate.

NPC patrol paths and activity areas use `data/map-features.js`: ordered points for routes and polygons for zones, each with a source and evidence status. Future route records can add timestamps, action labels, mission state and prerequisite conditions. This is the intended analytical link between quest/dialogue conditions and NPC movement.
