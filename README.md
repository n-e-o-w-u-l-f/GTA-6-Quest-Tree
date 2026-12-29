# GTA-6-Quest-Tree

Interactive, bilingual (DE/EN) research interface for GTA VI's story missions, optional questlines, side activities, hidden events and chapter transitions.

## Existing design — preserved
The current Leonida / Vice City visual identity remains the design baseline: custom skyline artwork, atmospheric background, typography, grid, grain, panels and responsive layout. Work on the quest index must not replace this visual system. Only compatible improvements to the existing interface are allowed.

## Quest index

- **Glyph atlas:** [Dalton Island / Marcus Fielding key](./glyph-atlas.html) — bilingual DE/EN reference, original in-game key image, 10 letter/number pairs, four deity glyphs, and separately labeled community readings for the Dalton inscriptions.
- 91 core story-mission nodes across five chapters (PC Gamer working baseline; game-file index reports 92 and is being reconciled).
- Additional optional questlines, side activities, hidden / unmarked events and chapter-specific tasks, plus separately classified file-evidence and hypothesis nodes for dialogue, random encounters, hidden-event prerequisites and long-range condition chains (232 selectable nodes in total).
- Chapter filter, search, main / side filters, path focus and selected-quest detail panel.
- Missable and major-transition warnings, character restrictions, source links and confidence labels.
- Dynamic SVG layout generated from structured quest data in `data/quests.js`.
- Dialogue / event index in `data/dialogue-index.js`: mission dialogue, ambient scenes, street encounters, source archive IDs, trigger timing, condition categories, explicit AND / OR groups and evidence classes.
- Detail panel links quests to known dialogue, start triggers, locations, waiting-time status and unresolved conditions without inventing unknown gates.
- Source catalog links the 2.5 MB mission metadata export and 111 MB multilingual dialogue corpus; the repository stores a normalized metadata index and provenance, not a verbatim mirror of the full copyrighted dialogue.

## Important research distinction
Published guides disagree on the story count: PC Gamer lists 91; GTA Series Videos labels its walkthrough 97 story missions; iGrandTheftAuto search indexing reports 96 story missions plus 22 required tasks. The site keeps the 91-node PC Gamer list as its current core baseline and separately retains additional walkthrough sections and task entries. This is not an official Rockstar count.

## Local development
Static site; serve the repository root with a local HTTP server so the ES modules load. Node.js 22+ is used for graph regression tests: `npm test` or `node --test`.

## Sources and evidence
See [RESEARCH.md](RESEARCH.md) for source reconciliation, the 91-vs-92 game-order discrepancy, missable warnings, dialogue indexing, trigger conditions and data semantics. Each quest node includes its guide source where available.

## GitHub Pages
The repository includes a Pages Actions workflow. Configure **Settings → Pages → Build and deployment → Source: GitHub Actions** if automatic Pages enablement is unavailable. The `gh-pages` branch is also maintained as a static branch-source fallback.
