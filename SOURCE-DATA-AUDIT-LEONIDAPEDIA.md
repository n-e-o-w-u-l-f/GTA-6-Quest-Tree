# External structured-data source audit: LeonidaPedia

Checked: 2026-12-30
Target build: GTA VI 1.0.2.1
Policy: research metadata only; never use third-party map imagery or raster tiles as our map base.

## Verified source package

LeonidaPedia's public catalog and schema documentation identify a 485 MB zipped SQLite database:

- Catalog ID: `data-sqlite`
- Filename: `gta6-leonidapedia-sqlite.zip`
- URL: `https://leonidapedia.wiki/media/downloads/data/gta6-sqlite-a1639e22c8.zip`
- SHA-256: `a1639e22c8fd5ca8df579301fc73f2136904a73e5421ece9c096415ed745705b`
- Build: `1.0.2.1`
- Catalog date: `2026-12-04`
- 9,876,688 rows, 52 tables (source documentation).

The source documentation says records across entity tables carry `entity_id`, joining to the link graph's typed ID through `entities` and `edges`. The edges have relation type, evidence, confidence and weight. Nested objects are partly flattened into dotted column names; deeper objects/lists are JSON text. This is a useful integration contract, but must be confirmed against the downloaded database before writing an importer.

## QuestTree-relevant tables

| Table | Rows | Important fields / use |
|---|---:|---|
| entities | 9,374 | Typed stable IDs, names, aliases, summaries and facets |
| edges | 23,965 | `src`, `rel`, `dst`, `evidence`, `conf`, `weight` |
| aliases | 2,440 | Surface names, target IDs, confidence, ambiguity and context |
| missions | 622 | `mission`, `order`, `chapter`, `arc`, `parent_mission`, title provenance and confidence |
| objectives | 211 | Program/table references and objective/fail-line data |
| cutscenes | 461 | Mission association, scene and ordering metadata |
| characters | 268 | Character identity, name evidence, mission links and line counts |
| phone_threads | 193 | Participants and first-story-point metadata |
| phone_messages | 7,498 | Thread, order, sender, reply choices, next-message links and script refs |
| program_summaries | 746 | Script category, launch, location, mission keys, trigger/state and summary |
| script_programs | 746 | Program identity, code/native metadata and hashes |

**Important count warning:** 622 is the total number of records in the source's `missions` table, not a claim that the main story has 622 missions. It includes a broader mission catalogue. The existing QuestTree's 91-vs-92 main-story discrepancy must be reconciled using explicit story classification and source provenance, not by comparing raw table totals.

## Map and world-layer tables

| Table | Rows | Potential layer |
|---|---:|---|
| map_activities | 1,963 | Mission/activity starts, trigger state and volumes |
| map_blips | 2,189 | Map marker definitions and positions |
| shops | 1,057 | Shop positions, category and confidence |
| interiors | 3,093 | Interior locations, enterability and confidence |
| map_objects | 9,547 | Placed world objects with x/y/z and interior context |
| properties | 305 | Garages, hotels, businesses and safehouses |
| collectible_placements | 634 | Collectible placement records and code references |
| spawn_zones | 3,204 | Spawn-zone metadata |
| ped_spawn_zones | 316 | Pedestrian spawn zones |
| vehicle_spawn_zones | 253 | Vehicle spawn zones |
| places | 431 | Place hierarchy and geographic context |
| easter_eggs | 161 | Discoveries, hooks, pins, steps and evidence metadata |

Position-bearing rows expose varying position sources, confidence and verification flags. Do not treat all coordinates as equally reliable or all positions as player-visible map markers. Preserve `x/y/z`, coordinate provenance, confidence, `verified_position`, interior/world space, and source references. Validate coordinate orientation, units, bounds and interior-vs-world context against our own known map control points before conversion.

## Script archives are separate from the SQLite metadata

The download documentation also lists distinct script deliverables:
- 84 MB decompiled pseudo-code, 751 files (746 programs plus supporting files).
- 448 MB VM exports, 756 files, including function bodies, strings, native references, globals/statics and cross-reference indexes.
- 12 MB native call-site export, 1,310,990 rows.
- 1.8 MB VM metadata export, 13,128 rows.

These are separate deliverables. The SQLite's 746 `script_programs` and 746 `program_summaries` rows do not imply that the full VM function bodies or full decompiled source are embedded in the database. The smaller VM metadata export is not a substitute for the 448 MB VM export or 84 MB pseudo-code archive.

## Integration plan and safeguards

1. **Inventory first:** download the catalog JSON and database only to the user's authorized working environment; verify the exact SHA-256 before extraction; record archive timestamp, build and source URL.
2. **Schema verification:** inspect `sqlite_master`, `PRAGMA table_info` and row counts. Compare actual schema to this published documentation. Fail closed if tables/columns/build differ.
3. **Quest reconciliation:** join `missions` to `entities`, `aliases`, `edges`, `objectives`, `cutscenes`, `phone_threads` and `program_summaries`. Distinguish main-story, side mission, contact, activity, branch, optional dialogue and inferred relation. Do not convert mere order or co-occurrence into a hard prerequisite.
4. **Map overlays:** stage each map table separately. Retain source IDs, table, source URL/hash, build, evidence, confidence and position verification. Deduplicate only with explicit stable identity or a documented spatial/entity match; do not merge on display name alone.
5. **Coordinate calibration:** compare known city/place/mission-start control points with our own SixNG world bounds and game captures. Validate axis direction, origin, scale, z, interior coordinate spaces and residual error. Do not render unvalidated coordinates as precise.
6. **Layer UX:** map each source category to a toggleable layer; default to low-clutter story/map context. Keep spawn zones, objects and blips separately filterable rather than dumping thousands of markers onto the default map.
7. **Independent validation:** treat the third-party extracted dataset as evidence, not infallible truth. Important mission gates, hidden events and map positions need corroboration from game files, scripts, direct game observation or multiple independent records.
8. **Copyright/source boundary:** use structured metadata and independently validated findings only. Do not copy third-party raster tiles, stitched pause maps, screenshots, satellite imagery, 3D models or other map artwork into our map.

The map's visual base must still be produced from our own game extraction and Map3D capture pipeline. Structured coordinates do not replace terrain imagery, orthorectification, calibration or tile generation.

## Current status

This is a verified source-catalog/schema research audit, not a database ingestion. The archive has not been downloaded, locally hash-verified, opened or queried in this repository. No claim is made that the published schema has been independently confirmed against the archive. Omarchy connection remains required for the intended local ingestion workflow and own-game map production.
