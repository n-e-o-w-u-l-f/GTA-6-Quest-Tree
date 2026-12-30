# GTA-6-Quest-Tree

Interactive, bilingual (DE/EN) research interface for GTA VI's Leonida world map, story missions, optional questlines, side activities, hidden events and chapter transitions.

## World map — default entry point

The site opens at [Leonida World Map](./map.html). The map implementation is now local-raster-only:
- No third-party map tile service or remote satellite layer is used by the Leonida map.
- The map bounds and aspect ratio are derived from the imported original raster; portrait geometry is preserved without forcing a square.
- The zoom slider exposes only zoom levels that have their own generated local raster tiles. The UI never advertises an upscale as new detail.
- Each zoom level has a separate local tile pyramid and a recorded width/height in `data/map-tile-manifest.json`.
- POI, NPC route, zone and evidence layers start disabled to prevent marker spam.
- Quest/evidence records retain their deep links. Coordinates use native pixels of the highest-resolution source raster.
- The Florida satellite comparison panel and its remote imagery dependency have been removed from the map app.

### Original raster import and tile generation

See [MAP-RASTER-PIPELINE.md](./MAP-RASTER-PIPELINE.md). The generator at `tools/build_map_tiles.py` creates local WebP tile pyramids from an original high-resolution Leonida raster, records its SHA-256, preserves its aspect ratio, and refuses zoom levels that would require upscaling. The manifest currently reports `awaiting_source`: the original game-derived master raster has not been supplied or verified, so no authentic map tiles exist yet. The app deliberately shows a source-missing state rather than a green grid, a fake map, or third-party tiles.

## World time, daylight and script database

- The map's TIME / SKY panel now includes a separate daylight model: **23 December = 12 h light / 12 h dark**, with daylight increasing again from 24 December. The 13.5 h summer peak and 11.99 h pre-anchor minimum are adjustable simulation assumptions, not confirmed Rockstar values.
- The script database audit is documented in [SCRIPT-DATABASE-AUDIT.md](./SCRIPT-DATABASE-AUDIT.md); the complete 746-row metadata catalog is [data/script-program-catalog.json](./data/script-program-catalog.json). Its sums match the published 582,740 functions and 15,102,712 pseudo-code lines. The audit reconciles the 745/746 program counts, 2,116 script/layout name rows, 756 structured VM-export files, 1.31 million native call sites and 13,128 VM metadata rows.
- Story progression is indexed in [data/story-flag-catalog.json](./data/story-flag-catalog.json) (729 rows, 53 named) and [data/script-architecture-audit.json](./data/script-architecture-audit.json) (mission launch routes, story000, random events, phone and spawn-set limitations).
- The 746 program metadata rows have a coverage audit in [data/script-program-catalog-audit.json](./data/script-program-catalog-audit.json). The source inventory in [data/source-corpus-inventory.json](./data/source-corpus-inventory.json) records exact URLs, byte counts and SHA-256 values for the script archives, 23 text/dialogue archives, the separate 2.9 GB mission-dialogue audio archive and the 52-table SQLite corpus, with explicit ingestion gaps.
- Clock/weather code coverage is recorded in [data/time-weather-script-audit.json](./data/time-weather-script-audit.json), with per-native caller inventories in [data/time-native-callers.json](./data/time-native-callers.json). Four scripts demonstrably override milliseconds per in-game minute, so the 5,000 ms base rate is not universal; Buck Me sets 6,000 ms/minute and Quit Your Job, Sell Your House sets 2,000 ms/minute under a mission condition.
- The complete 106-program `GET_CLOCK_HOURS` summary pass is stored in [data/clock-hour-program-audit.json](./data/clock-hour-program-audit.json); its curated 37-entry time/date/weather gate list is [data/clock-hour-gates.json](./data/clock-hour-gates.json). The 18 weather-native caller inventories are in [data/weather-native-callers.json](./data/weather-native-callers.json). Four season hashes and the day-fraction native are documented in [data/time-weather-script-audit.json](./data/time-weather-script-audit.json).
- The VISE 1.0.2.1 audit reports 5,000 ms per in-game minute (120 real minutes per full in-game day), a night predicate of 18:00–06:00, date support from 1970–2499, and script-visible season/cycle functions. This conflicts with an earlier community stopwatch estimate of 144 minutes per day; both remain tracked pending controlled gameplay measurement.
- The complete 84 MB decompiled-program archive and 448 MB structured VM export have been located but not ingested into this working session. The audit therefore does not claim that all 746 program bodies have already been read.

## Quest index — preserved

The existing quest research remains available at [Quest Intelligence](./quest-tree.html).

- **Glyph atlas:** [Dalton Island / Marcus Fielding key](./glyph-atlas.html) — bilingual DE/EN reference, original in-game key image, 10 letter/number pairs, four deity glyphs, and separately labeled community readings for the Dalton inscriptions.
- 91 core story-mission nodes across five chapters (PC Gamer working baseline; game-file index reports 92 and is being reconciled).
- Additional optional questlines, side activities, hidden / unmarked events and chapter-specific tasks, plus separately classified file-evidence and hypothesis nodes for dialogue, random encounters, hidden-event prerequisites and long-range condition chains (232 selectable nodes in total).
- Chapter filter, search, main / side filters, path focus and selected-quest detail panel.
- Missable and major-transition warnings, character restrictions, source links and confidence labels.
- Dynamic SVG layout generated from structured quest data in `data/quests.js`.
- Dialogue / event index in `data/dialogue-index.js`: mission dialogue, ambient scenes, street encounters, source archive IDs, trigger timing, condition categories, explicit AND / OR groups and evidence classes.
- Detail panel links quests to known dialogue, start triggers, locations, waiting-time status and unresolved conditions without inventing unknown gates.
- Each dialogue record exposes an **Investigate on Map** link. Deep links open the corresponding evidence inspector; returning to Quest Intelligence selects the associated quest node.
- Source catalog links the 2.5 MB mission metadata export and 111 MB multilingual dialogue corpus; the repository stores a normalized metadata index and provenance, not a verbatim mirror of the full copyrighted dialogue.

## Important research distinction

Published guides disagree on the story count: PC Gamer lists 91; GTA Series Videos labels its walkthrough 97 story missions; iGrandTheftAuto search indexing reports 96 story missions plus 22 required tasks. The site keeps the 91-node PC Gamer list as its current core baseline and separately retains additional walkthrough sections and task entries. This is not an official Rockstar count.

## Local development

Static site; serve the repository root with a local HTTP server so the ES modules load. Node.js 22+ is used for graph and map regression tests: `npm test` or `node --test`.

## Sources and evidence

See [RESEARCH.md](./RESEARCH.md) for quest source reconciliation, the 91-vs-92 game-order discrepancy, missable warnings, dialogue indexing, trigger conditions and data semantics. See [MAP-DATA-SOURCES.md](./MAP-DATA-SOURCES.md) for map data provenance.

## GitHub Pages

The repository includes a Pages Actions workflow. Configure **Settings → Pages → Build and deployment → Source: GitHub Actions** if automatic Pages enablement is unavailable. The `gh-pages` branch is also maintained as a static branch-source fallback.
