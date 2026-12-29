# GTA VI Leonida elevation and bathymetry pipeline

**Current status (2026-12-29): BLOCKED — source game archives were not available in the inspected local locations. No bathymetry map is claimed or published yet.**

## Source data and resolution

The SixNG extractor exposes three complementary height sources:

### 1 m water-height tiles

The streamed water-height grid contains 738 tiles of 512 × 512 R16_UNORM samples (nominally 1 m per texel). The stored height conversion is:

height_m = (sample_unorm - 0.5) × 1600

These tiles contain ground, roofs, and seabed, so they must be classified before producing a seabed-only layer. The grid is 32 × 66 cells, each 512 m, with row 0 at the north edge and a world extent approximately X -13,312..3,072 m, Y -9,216..24,576 m. SixNG aligns the tiles against fallback textures and checks seams; use its cell metadata rather than guessing tile order.

### 8 m dual-plane terrain / seabed map

The local SixNG v0.58.1 CLI help documents heightmap levels --hmap as a dual-plane PAMH/HMAP source:
- 1,476 tiled 512 m blocks are stitched into a 2,304 × 2,624 world mosaic at 8 m/cell.
- The two planes represent a maximum rooftop/canopy envelope and a minimum ground/seabed envelope.
- The documented minimum reaches -302 m.
- SixNG writes 16-bit PNGs and JSON metadata; --preview adds hillshade previews.

This is the best broad-coverage candidate for continuous land-ground and seabed relief. The 1 m water-height tiles should be retained as a higher-resolution supplemental source, not blindly interpreted as seabed.

### 9.77 m whole-world surface map

The separate MHIU source in common.rpf is 2048 × 2048 u8 samples at approximately 9.77 m per pixel, with a documented Z range of -50..500 m. Use it as an independent cross-check and surface reference, not as a substitute for the HMAP min-plane data.

## Required local inputs

- common.rpf
- textures.rpf
- levels.rpf
- A valid SixNG index for each required archive

A local audit on 2026-12-29 confirmed that SixNG v0.58.1 was installed and its CLI help was available, but sixng info --game C:\XboxGames returned an empty archive list. Searches of the inspected C:/E: locations did not locate the required RPF archives. Standard Xbox GameSave wgs and pgs folders and the inspected SaveGarage backup folder contained no files. The private audit record in Backup-Inbox contains exact paths and hashes.

## Reproducible extraction

From a Windows shell in the SixNG directory:

powershell
.\sixng.exe info --game "<GTA-VI-root>"
.\sixng.exe index --game "<GTA-VI-root>" --work "<work-root>"
.\sixng.exe water --game "<GTA-VI-root>" --work "<work-root>" --height-tiles --inland --pools --detail -o "<output-root>"
.\sixng.exe heightmap common --game "<GTA-VI-root>" --preview -o "<output-root>"
.\sixng.exe heightmap levels --game "<GTA-VI-root>" --hmap --preview -o "<output-root>"

The installed CLI help confirms the index command. The water export must include --height-tiles; the default mosaic is downsampled to 4 m/px.

## Required processing and QA

1. Use SixNG's cell-placement metadata and fallback-texture alignment. Never sort tile filenames numerically or guess their positions.
2. Validate tile coverage and every reported edge seam; record missing cells and continuity failures.
3. Decode the R16_UNORM height values to metres and preserve the original tile values.
4. Align the 1 m water-height tiles with the 8 m HMAP and 9.77 m MHIU sources in the same game coordinate system and vertical datum.
5. Use the HMAP min plane as the broad ground/seabed candidate and max plane as the roof/canopy envelope. Separate land, seabed, roofs, and inland water.
6. Preserve inland surfaces and pools as distinct geometry/layers.
7. Generate a combined elevation/bathymetry raster, a depth-class raster, metadata, and a whole-Leonida preview.
8. Verify coordinate orientation, vertical datum, coastal transitions, no-data regions, and output dimensions before calling the map complete.

## Licensing and data hygiene

Do not commit Rockstar RPF archives, proprietary extracted textures/models, or personal savegame files to this public repository. Commit only original processing code, metadata, analysis, and derived outputs that are appropriate to redistribute. Keep personal savegame backups in a private repository.

## Source

- SixNG extractor and technical notes: https://github.com/holdmysocks/SixNG
- Private local inventory and hash record: Backup-Inbox/intake/records/GTA-VI-BMAX-2026-12-29.md
