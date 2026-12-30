# GTA VI map icon assets and provenance

## Goal

Use the original GTA VI map/minimap symbols for POI markers, preserving the game's icon identity rather than substituting generic Leaflet circles or emoji.

## Verified source layers

1. **Game icon names and blip identifiers** — GTA VI Explorer documents 1,608 blip icon entries, including 1,554 named `blip_*` images and 52 blip categories. It also lists exact game icon names for map categories such as gas stations, ATMs, banks, food, convenience stores, clothing, police stations, bus stops, gyms and bars.
   - https://six.mics.dev/map/game
2. **Blip style/icon hashes** — Kerosene's 2026-12-25 export was read from `data.rpf/data/ui/loose/map/data/blip_data.zmt` and `data/ui/loose/main_colortable.zmt`, build 1.0.2.1. It reports roughly 1,100 styles and 1,600 icons, with a public-name subset and JOAAT hashes.
   - https://kerosene.gg/research/database/blip-styles/
   - JSON: https://kerosene.gg/research-db/blip-styles.json?v=2026-12-25
3. **Vectorized HUD/minimap icon pack** — a community post announces a 158-icon vectorized collection sourced from the game's HUD & UI Elements folder. The linked archive is a candidate asset source, not yet imported or independently checksum-verified.
   - Post: https://www.teapawt.net/GTAGFX/status/2133222804967272819
   - Archive: https://e.pcloud.link/publink/show?code=kZk6V77Zu6wyRo7fpgmIRoEKiluadL0f30by

## Important distinction

The Kerosene JSON is a metadata table (names, style/icon references, colour names, RGBA values and JOAAT hashes); it is not the sprite artwork. GTA VI Explorer likewise documents the game's icon names, not a distributable texture atlas. The 158-icon vectorized archive is the current candidate for actual marker artwork, but its files must be downloaded, inventoried, checked for SVG/PNG dimensions, transparent padding, duplicate variants and hashes before the website can point at them.

Do not generate fake icons or label generic symbols as original game sprites. Until the archive is ingested, marker rendering must remain explicitly pending.

## Marker integration contract

- Store source artwork under `assets/gta6/map-icons/`, retaining source filenames where possible.
- Keep a manifest mapping: stable internal ID, original display name, exact in-game `blip_*` name (when known), JOAAT hash (when known), source archive path, SHA-256, native dimensions, format, attribution and verification status.
- POIs reference the stable icon ID; do not infer coordinates from icon names.
- Use original image dimensions/aspect ratio and transparent bounds. Avoid recolouring original art unless the game itself applies a documented tint.
- Keep quest/event pins distinct from ordinary shops and services, with a visible evidence status.
- At low zoom, cluster or simplify dense points; at high zoom, reveal the original icon. Keep marker screen size stable unless an intentional zoom-dependent size is specified.
- Clicking a marker opens the POI record and its QuestTree event; clicking the quest location link recentres the map on the same POI ID.

## Current import status

- Game icon identifiers and a subset of hashes: researched.
- Candidate 158-icon artwork archive: identified, not downloaded.
- Original sprite files in this repository: none verified yet.
- Complete POI-to-icon mapping: pending source asset ingestion and POI data.


## Exact category-to-blip identifier catalogue

The GTA VI Explorer game-map audit was opened and checked directly. It identifies 1,608 blip entries (1,554 named `blip_*` image references and 52 categories) and lists exact blip identifiers for 24 common POI groups. The normalized, machine-readable subset is stored in [`data/map-icon-catalog.json`](./data/map-icon-catalog.json).

Examples include:
- Gas stations → `blip_ambient_store_gas_station`
- ATMs → `blip_ambient_atm`
- Banks → `blip_ambient_location_bank`
- Food → `blip_ambient_store_food`
- Clothing → `blip_ambient_store_clothes`
- Police stations → `blip_location_police_station`
- Landmarks → `blip_ambient_landmark`
- Gyms → `blip_ambient_activity_gym`

The icon identifiers are reported as exact game-file names. The category pairings are the Explorer authors' interpretation, so the manifest records them as `community-paired`, not as Rockstar-confirmed classification rules. The Explorer page is text-only and does not provide the sprite artwork. Therefore this catalogue improves the exact mapping layer but does not falsely mark any image file as imported.
