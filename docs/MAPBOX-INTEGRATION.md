# Quest Tree ↔ Leonida Mapbox integration contract

## Canonical ownership

- The Quest Tree repository owns quest identity, taxonomy, narrative metadata, evidence classification, source references and quest relationships.
- Leonida Mapbox Explorer owns map rendering, spatial layers, coordinate transforms and user-created map annotations.
- The stable `quest.id` is the cross-project identifier. Never derive identity from translated labels or display names.

## Deep-link contract

The Quest Tree opens Mapbox with `?quest=<URL-encoded quest.id>`. Mapbox resolves that exact ID against the shared Quest Tree dataset and provides a return link to the same quest. Unknown IDs must produce a visible not-found state; they must not silently select another quest.

## Spatial evidence gate

A quest without verified spatial coordinates remains a linked research item, not a fabricated map marker. Mapbox may show its title, ID, chapter/group, evidence status and source context, while clearly stating that no verified position is attached. Coordinates may be added only with an explicit source and a documented coordinate reference / transform.

## Shared media and spatial record

- `data/quest-media.json` is the lightweight runtime index consumed by Mapbox. Its IDs must match `data/quests.js`; the graph dataset remains canonical.
- `video` supports only YouTube: `provider: "youtube"`, an 11-character video ID, language `en`, title/channel, and an optional start offset. No video is attached unless its ID and relevance are checked.
- `mapPositions` is an array because a script can have more than one verified trigger location. Each item preserves native `gameX/gameY`, transformed `mapX/mapY`, Web Mercator `lng/lat`, location labels, mission key, source URL and provenance. Empty arrays are valid and must not be replaced with guessed pins.
- The source coordinate transform from the Open GTA 6 Map data contract is:
  - `mapX = (gameX + 16384) / 32`
  - `mapY = (16384 - gameY) / 32`
  - `lng = ((mapX + 3072) / 8192) * 360 - 180`
  - `lat = atan(sinh(pi * (1 - 2 * (mapY + 3072) / 8192))) * 180 / pi`
- The raster pyramid uses 512-pixel tile slots and Mapbox zooms 3–10. Folder level `f = zoom - 5`; levels `-2` and `-1` are served from `tiles-low/`, while levels `0`–`5` are served from `tiles/`. The source map square is clipped to `TILES = { minX: 160, minY: 160, maxX: 832, maxY: 800 }`, producing Web Mercator bounds `[-37.96875, 9.79567758, -8.4375, 35.46066995]`. For each tile, subtract world tile offset `12 * 2^f` from Mapbox X/Y to obtain the source tile X/Y. These constants and the transform are taken from the Open GTA 6 Map `src/coords.ts`.

## Evidence separation

Guide-derived entries, player observations, community mapping, inferred triggers and original-game-file/code findings must remain distinct. Only original-game-file/code-confirmed findings may be promoted to the production-confirmed category. Guide sequence is not a hard prerequisite unless evidence establishes that edge.

## Map asset attribution

The Open GTA 6 Map base tiles are licensed CC BY 4.0. Credit “Open GTA 6 Map” with a link to https://github.com/fbritoferreira/gta6 and preserve the licence notice. Rockstar-owned assets remain separately copyrighted; the CC BY notice does not license Rockstar assets. Do not use the LeonidaPedia game-extracted aerial image without a reuse licence.
