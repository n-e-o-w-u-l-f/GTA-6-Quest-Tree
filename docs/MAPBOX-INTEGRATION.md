# Quest Tree ↔ Leonida Mapbox integration contract

## Canonical ownership

- The Quest Tree repository owns quest identity, taxonomy, narrative metadata, evidence classification, source references and quest relationships.
- Leonida Mapbox Explorer owns map rendering, spatial layers, coordinate transforms and user-created map annotations.
- The stable `quest.id` is the cross-project identifier. Never derive identity from translated labels or display names.

## Deep-link contract

The Quest Tree opens Mapbox with `?quest=<URL-encoded quest.id>`. Mapbox resolves that exact ID against the shared Quest Tree dataset and provides a return link to the same quest. Unknown IDs must produce a visible not-found state; they must not silently select another quest.

## Spatial evidence gate

A quest without verified spatial coordinates remains a linked research item, not a fabricated map marker. Mapbox may show its title, ID, chapter/group, evidence status and source context, while clearly stating that no verified position is attached. Coordinates may be added only with an explicit source and a documented coordinate reference / transform.

## Evidence separation

Guide-derived entries, player observations, community mapping, inferred triggers and original-game-file/code findings must remain distinct. Only original-game-file/code-confirmed findings may be promoted to the production-confirmed category. Guide sequence is not a hard prerequisite unless evidence establishes that edge.

## Map asset attribution

The GTADB community map tiles are licensed CC BY 4.0. Preserve the required attribution, link to the license, and describe adaptations. Rockstar-owned assets remain separately copyrighted; the CC BY notice does not license Rockstar assets. Do not use the broken LeonidaPedia external image URL as if it were a verified or licensed source.
