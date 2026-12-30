# External structured-data source audit: LeonidaPedia

Checked: 2026-12-30
Target build: GTA VI Xbox/PS5 1.0.2.1
Policy: research metadata only; never use third-party map imagery or raster tiles as our map base.

## Newly verified source package

LeonidaPedia's public downloads catalog identifies a 485,308,626-byte SQLite ZIP:

- Catalog ID: `data-sqlite`
- Filename: `gta6-leonidapedia-sqlite.zip`
- URL: `https://leonidapedia.wiki/media/downloads/data/gta6-sqlite-a1639e22c8.zip`
- SHA-256: `a1639e22c8fd5ca8df579301fc73f2136904a73e5421ece9c096415ed745705b`
- Build: `1.0.2.1`
- Catalog date: `2026-12-04`
- 9,876,688 rows, 52 tables (per source documentation).

The source documentation describes typed entity relationships and evidence-bearing edges. Relevant tables include:

| Table | Rows | Potential QuestTree / map use |
|---|---:|---|
| entities | 9,374 | Stable entity IDs for missions, people, places, scripts |
| edges | 23,965 | Typed relationships with evidence/confidence |
| aliases | 2,440 | Title/name alias resolution |
| missions | 622 | Mission order, chapter, arc, parent and confidence metadata |
| objectives | 211 | Mission objective/fail-line records |
| map_activities | 1,963 | Activity/mission starts with positions and trigger metadata |
| shops | 1,057 | Shop location catalogue |
| interiors | 3,093 | Interior locations and position confidence |
| map_objects | 9,547 | Placed world objects with coordinates |
| collectible_placements | 634 | Collectible placements and code references |
| spawn_zones | 3,204 | NPC/vehicle spawn-zone metadata |
| ped_spawn_zones | 316 | Pedestrian spawn zones |
| vehicle_spawn_zones | 253 | Vehicle spawn zones |
| places | 431 | Place hierarchy / map context |

The same download page documents the separate script archives:
- 84 MB decompiled pseudo-code, 751 files (746 programs plus supporting files).
- 448 MB VM exports, 756 files, including function bodies, strings, native references, globals/statics and cross-reference indexes.
- 12 MB native call-site export, 1,310,990 rows.
- 1.8 MB VM metadata export, 13,128 rows.

These are separate deliverables; the 1.8 MB VM metadata package is not a substitute for the 448 MB per-program VM export or 84 MB pseudo-code archive.

## Implications

1. The source SQLite is a high-value candidate for resolving the provisional 91-vs-92 main-mission discrepancy. Its `missions`, `entities`, `aliases`, `edges` and `objectives` tables should be reconciled before manually editing titles or inventing a missing mission.
2. The `map_activities`, `shops`, `interiors`, `map_objects`, `collectible_placements` and spawn-zone tables can seed structured overlay layers after coordinate-system validation.
3. Every imported row must retain source table, source row/entity ID, build, source URL/hash, confidence and evidence. Coordinates must be transformed and checked against the RAGE world coordinate system before rendering.
4. The database is a third-party extracted data package. Treat it as a research/metadata source and independently validate important claims. Do not copy its raster tiles, screenshots, satellite images or other third-party map artwork into our map.
5. The map's visual base must still be produced from our own game extraction and Map3D capture pipeline. Structured coordinates do not replace terrain imagery, orthorectification or tile generation.

## Current status

This is a verified source-catalog and schema discovery, not an ingestion. The archive has not been downloaded, hash-verified locally, opened or queried in this repository. Omarchy connection is still required for the intended local ingestion workflow and own-game map production.
