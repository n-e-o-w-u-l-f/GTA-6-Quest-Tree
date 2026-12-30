# Quest Tree Structural Audit

Checked: 2026-12-30
Branch: `feature/leonida-world-map`

## Findings

### 1. Main-story count mismatch — unresolved, blocking completeness claims

The current `data/quests.js` defines 91 main-story mission nodes:

| Chapter | Current QuestTree | Published story-data manifest |
|---|---:|---:|
| 1 | 22 | 18 |
| 2 | 11 | 15 |
| 3 | 26 | 24 |
| 4 | 25 | 25 |
| 5 | 7 | 10 |
| **Total** | **91** | **92** |

The manifest values are recorded in `data/source-corpus-inventory.json` under `story-data`. That archive is marked `identified-not-ingested`; its SHA-256 is recorded there. The QuestTree list is explicitly guide-derived and provisional. Do not guess which titles are missing or incorrectly assigned. Resolve only after ingesting the original story export and reconciling stable mission IDs, chapter IDs, objectives and alternate/duplicate records.

### 2. Main-story edges are walkthrough-order, not verified unlock gates

In `data/quests.js`, each main mission after the first in a chapter links to the immediately preceding listed mission using `relation: "walkthrough-order"`. The UI displays these as graph edges and separately labels the build as a research index. This is a linear guide sequence, not evidence that the game hard-locks each mission behind the previous one.

Keep the relation type explicit. Do not relabel these edges as prerequisites unless the story export, script control flow or reproducible in-game evidence proves the gate.

### 3. Side-quest links mix group context and sequence assumptions

Side entries are grouped by contact/activity. For selected named groups, subsequent entries are linked as `questline`; other groups use `group-list`. This is a useful browsing model, but the current source labels are generally guide/index references rather than verified trigger dependencies. A group sequence must not be interpreted as a hard prerequisite chain without evidence.

Parallel evidence records are intentionally anchored to a mission using `dialogue-evidence`; they describe reported or dialogue-mentioned routes and must remain distinct from selectable gameplay branches.

### 4. Map feature coordinates are still empty

`data/map-features.js` currently exports empty arrays for POIs, NPC routes and NPC zones. The map can render those layers, but there are no populated route/zone/POI datasets to display. This is a data blocker, not a rendering defect.

### 5. Raw script and VM corpora remain un-ingested

The source inventory marks the 84 MB decompiled script archive, 448 MB VM export, 12 MB native call-site archive and 1.8 MB VM-data archive as not ingested. It also marks the 2.5 MB story export as not ingested. Consequently the 746 program index is metadata coverage, not an end-to-end read of all program bodies or a complete caller/callee graph.

## Required reconciliation order

1. Ingest and hash-verify the story export; reconcile its 92 reported main missions against the 91 guide-derived nodes.
2. Build stable mission records from source IDs, not title-only slugs. Preserve alternate spellings and duplicate title collisions as aliases.
3. Derive prerequisite edges separately from walkthrough order, with evidence references and confidence on every edge.
4. Ingest the decompiled scripts, VM exports, native call sites and VM data; construct a caller/callee graph and map mission launch/condition functions to stable quest IDs.
5. Populate map POIs, NPC routes and zones only from source-backed coordinates or clearly labelled player observations; do not fabricate coordinates.
6. Add regression tests for count reconciliation, duplicate IDs, dangling links, unsupported prerequisite claims and evidence provenance.

## Status

This audit is a source/code inspection of the public branch. It does not claim that the missing binary corpora were downloaded, that the game was inspected locally, or that the map was baked. The local GTA VI game-data extraction and native aerial map generation still require the connected Omarchy environment.
