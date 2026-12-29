# Leonida map data sources and attribution

## Primary Leonida raster

The map viewer loads the Z0–Z6 daytime raster tiles from the public GTADB repository:

- Tile root: https://github.com/rolux/gtadb.org/tree/main/maps/tiles/6/day
- Tile URL layout: `{z}/{z},{y},{x}.jpg`
- Coordinate system and tile bounds: aligned to the documented GTADB / NoManPlay CRS.Simple grid.
- Tile coverage is clamped to the published Z0–Z6 ranges in `map-core.js`; out-of-range tiles are not requested.
- Native source resolution ends at Z6. Zoom beyond Z6 is an interpolation/upscale, not additional source detail.

Preferred attribution required by the source:
> GTA VI Map Tiles (CC BY 4.0) — https://map.gtadb.org

This project displays the attribution in the map footer and links to the [Creative Commons Attribution 4.0 International license](https://creativecommons.org/licenses/by/4.0/).

The raster tiles and landmark data are licensed by GTADB.ORG and contributors under CC BY 4.0 unless otherwise stated. The current viewer consumes the remote tiles and does not mirror them into this repository.

## Florida satellite imagery reference

The optional Florida reference panel uses Esri World Imagery:

- Service: https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer
- Attribution displayed in the panel: Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community.

This is real-world Florida imagery and is deliberately kept in a separate map panel. It is not georeferenced to Leonida, is not overlaid on the fictional game world, and must not be presented as a true satellite image of Leonida. It is a visual reference for vegetation, wetlands, water, islands and coastal patterns only.

## Data integrity and current limitations

- The full Leonida overview opens at zoom 0.
- Five additional user-facing zoom stops are provided at levels 1–5.
- The source also contains native levels 6 and 7.5; level 7.5 is beyond native source resolution and is clearly labeled as upscale.
- The existing quest graph has no verified map coordinates for its 232 nodes. The map therefore does not invent mission or POI markers. The quest network remains available from the navigation.
- The repository's existing bathymetry pipeline remains blocked until the required local game archives are available. See [BATHYMETRY.md](./BATHYMETRY.md).


## Dialogue unlock conditions and spatial evidence

`data/map-evidence.js` derives one map-research record for every condition in the normalized `data/dialogue-index.js` evidence records. The Quest Tree's dialogue panel links to `map.html?evidence=<evidence-id>`, which opens the matching map inspector and displays:

- Individual condition types and their evidence status.
- AND / OR condition groups.
- Trigger / start-location references, when present in the source record.
- Source URL and evidence summary.
- A map jump only when a verified coordinate is registered.

`MAP_EVIDENCE_LOCATIONS` is the explicit coordinate registry. It is intentionally empty until a location is verified against game-map geometry. A textual place name or mission start location is not silently treated as an NPC spawn coordinate.

NPC patrol paths and activity areas use `data/map-features.js`: ordered points for routes and polygons for zones, each with a source and evidence status. Future route records can add timestamps, action labels, mission state and prerequisite conditions. This is the intended analytical link between quest/dialogue conditions and NPC movement.


## World clock, calendar and seasonal evidence

The research panel is backed by `data/world-time-evidence.js`. It distinguishes:

- **In-game UI:** phone home-screen clock and temperature; pause-map clock; Weather app hourly and two-day forecasts and sunset time.
- **Reported time scale:** about 6 real seconds per in-game minute, 6 real minutes per in-game hour, and 2h24m per in-game day. This remains a community measurement to reproduce with a stopwatch.
- **Weekday lead:** Rita's reported Tuesday-night cemetery line in Grayson. This is a player-reported reactive dialogue line, not proof of a functioning weekly schedule.
- **Calendar UI:** Tenebrae Lux shows six October dates (11, 14, 20, 23, 27, 30) in its own puzzle. Do not equate this with the open-world date.
- **Story date inference:** Lucia's reported 20 November 2000 birthday and her inferred age at story opening suggest a possible 23 November 2026 opening date (Monday). This is an inference from license/age reporting, not a displayed world-calendar value.
- **Season inference:** sunset times reported across chapters can be compared with real Miami, but the mapping is ambiguous. Published community estimates disagree (roughly February–September versus November–April). Use temperature, sunset, daylight-saving shifts, storm frequency and narrative chronology together.

No current in-world weekday or date is exposed as confirmed until a direct display or reproducible script-level finding is found.

## Celestial evidence

The constellation ledger is in `data/celestial-evidence.js`. It tracks the Dalton Island Virgo-like ceiling pattern, floor activation, changing light sequence, the Virgo Snapmatic horoscope/door interpretation, Mars/Aries/Demeter associations, and proposed projection of star points onto Leonida.

These are separately classified as community observations or hypotheses. The map must not turn a visual resemblance into a confirmed astronomical trigger. Tests should log the exact in-game clock, weather, character, location, story state, light sequence and repeatability.


## Calendar fields, seasons, timed events and NPC schedules

The current external extraction reports add several concrete findings:

- The LeonidaPedia Xbox v1.0.2.1 file-analysis page reports three date checks (year, month, day) in one script, identified as Hunter Contact. This proves at least one script can query calendar fields; it does not prove a global date display or establish the current weekday.
- The weather data is organized into four configured seasons: Winter, Spring, Summer and Autumn. A published index lists 109 / 104 / 111 / 106 schedule entries respectively. These are configuration counts, not season lengths or month mappings.
- The St Lucia Lighthouse ghost-ship script is reported to run from 20:00 to 05:00 and to choose its thunderstorm type based on the season.
- The post-Russo José Bermúdez bar scene is reported to end at 23:00 or when rain passes a threshold.
- Vicki's public performance at Delights Cabaret is reported to be available 15:00–18:00 on the same in-game day as completion of Girls' Trip.
- Andy's dialogue has reported 21:00–04:00 and 04:00–09:00 variants; rain is checked first and can override the clock-based greeting.
- Phone messages and calls have several delivery windows, including 03:00–06:00, 06:00–20:00, 07:00–23:00, 23:00–03:00 and 23:00–07:00. Exact message IDs and prerequisite flags still need to be matched.
- An hourglass/clock icon on a map activity is reported to mean an expiring opportunity, not merely an event that opens at a particular time. This must be tracked separately from time-of-day gates.

NPC schedule research:

- The public schedule index reports 4,861 schedule names across 37 districts, 226 groups and 219 packs.
- The Quest Tree now has evidence entries for the ghost ship's 20:00–05:00/season gate, José's 23:00-or-rain cutoff, and Vicki's same-day 15:00–18:00 performance. These appear in the map condition inspector and are still labelled according to their evidence source.
- Its index contains folder paths, district/group names and internal tile-code prefixes, but not exact times, ped models or coordinates. Those details are in separate schedule files that have not yet been extracted from this index.
- Next technical task: retrieve and parse the schedule packs; map each schedule's internal tile code to the Leonida map grid; recover time windows and waypoint/scenario transitions; then validate against in-game captures.

Sources:
- https://www.leonidapedia.wiki/systems/conditions?kind=time
- https://www.thatsgta.com/database/weather/seasons/
- https://six.mics.dev/locals?role=Stripclub
- https://zero1gaming.io/guides/gta-6-skip-time-sleep-and-pass-the-hours
- https://games.gg/grand-theft-auto-vi/guides/nude-scenes-gta-6/


## Dalton Island astronomy lead: March 12, 1982 at 03:34

A community video claims that 15 of 16 ceiling lights in the Dalton room align with Virgo and that reconstructing the Miami sky for March 12, 1982 at 03:34 places Mars and the Moon inside the floor ring. A separate report describes a ferry ticket with a March 12, 03:34 AM validity time but no year.

This is recorded in `data/celestial-evidence.js` as `UNVERIFIED_COMMUNITY_HYPOTHESIS`, not a confirmed puzzle solution. Independent reconstruction must check the ticket image, all 16 star coordinates, alternative constellations, sky positions across candidate years, and whether the 1982 plaque is actually connected. Current reporting still describes the Dalton door as unsolved.
