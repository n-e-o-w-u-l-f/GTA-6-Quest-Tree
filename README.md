# GTA-6-Quest-Tree

Interactive, bilingual (DE/EN) research interface for mapping GTA VI missions, optional branches, prerequisites and unresolved story conditions.

## Current interface
- Cinematic Leonida / Vice City-inspired art direction with a custom skyline illustration, atmospheric lighting, grid, grain and responsive layout.
- Dynamic SVG quest graph generated from the quest dataset (not a static screenshot).
- Selecting a quest reveals its prerequisites and downstream branches; connected nodes are highlighted automatically.
- Search, story/side/open-research filters, path-focus toggle, reset and German/English UI.
- Keyboard-accessible quest nodes and reduced-motion support.

## Run locally
Requires Node.js 22 or newer for regression tests. The site itself is static: open `index.html` through a local static server. Run tests with `npm test` or `node --test`.

## Data integrity
The current nodes are a provisional research seed, not a complete or officially verified mission list. Unverified relationships must remain visibly provisional until supported by reliable sources or in-game evidence. Do not convert an inferred edge into a mandatory prerequisite without evidence.

## GitHub Pages
The repository includes a Pages Actions workflow. If the workflow cannot enable Pages automatically, configure **Settings → Pages → Build and deployment → Source: GitHub Actions**. The `gh-pages` branch is also maintained as a static branch-source fallback.
