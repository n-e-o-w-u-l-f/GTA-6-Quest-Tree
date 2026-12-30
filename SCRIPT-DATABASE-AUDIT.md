# GTA VI script database — coverage and analysis status

## Scope and build identity

This audit tracks public script research for GTA VI build **Xbox / PS5 1.0.2.1**. The datasets are third-party reverse-engineering work, not Rockstar documentation. The repository records source references and analysis results; it does not redistribute the game archives or copyrighted script dumps.

## Complete public script corpora located

| Corpus | Published coverage | What it contains | Current access / analysis status |
|---|---:|---|---|
| LeonidaPedia decompiled scripts | 746 programs; 751 ZIP entries; 84 MB; 582,740 functions; 32,703,447 instructions; 15,102,712 pseudo-code lines | Readable pseudo-code, one text file per program, opcode/native tables and VM write-up | Full archive identified; archive could not be downloaded into this working session, so no claim that all 746 bodies have been read |
| LeonidaPedia script VM exports | 756 files; 447 MB | Per-program JSON, function bodies, strings, native references, globals/statics and cross-reference indexes | Full export identified; not locally ingested |
| Native call-site export | 1,310,990 rows; 12 MB | Every native call site, program, address and native | Identified; not locally ingested |
| Script VM data | 13,128 rows; 1.8 MB | Opcodes, natives, programs, launch graph and cross-references | Identified; not locally ingested |
| Kerosene story-script listing | 2,116 rows | Program names and named script-layout files; includes more than executable programs | Listing identified; must not be mistaken for 2,116 decompiled programs |
| Kerosene archive inventory | 3,072 archive entries | 745 script programs, 1,452 named layouts, 857 hash-only layouts, 13 parsed-data resources and one .zdatb | Inventory reconciled as a separate archive-level count |

Primary sources:
- [LeonidaPedia script downloads](https://www.leonidapedia.wiki/downloads/scripts-and-code)
- [Kerosene story-script table](https://kerosene.gg/research/database/scripts/)
- [Kerosene script archive format and inventory](https://kerosene.gg/research/formats/script-archives/)
- [VISE GTA VI 1.0.2.1 reverse-engineering hub](https://letilav0.github.io/VISE/)
- [openRAGE GTA VI native database and extraction workflow](https://github.com/openRAGE-org/gta6-natives)

The repository now contains a normalized [746-entry script program catalog](./data/script-program-catalog.json), including program index, name, category, internal key, function count, pseudo-code line count, system tags and launch information where published. Summing all rows yields **582,740 functions** and **15,102,712 pseudo-code lines**, matching the explorer's published totals exactly.

## Program categories in the 746-program explorer

The published explorer classifies the 746 programs as follows:

| Category | Programs |
|---|---:|
| Story missions (main + side stories) | 153 |
| Side missions / contacts | 141 |
| World events | 158 |
| Activities | 42 |
| Minigames | 10 |
| Discoveries / secrets | 12 |
| Story flow | 12 |
| Shared libraries | 25 |
| Other (scene groups, menus, game modes, etc.) | 193 |
| **Total** | **746** |

This is a classification of program files, not a count of missions or quest nodes. The explorer notes that 2.7% of pseudo-code lines still contain unstructured `goto` control flow, and some virtual/builtin call argument counts are inferred. Its AI-written program summaries are explanatory annotations; the cited pseudo-code remains the evidence.

## Mission, story-flag and world-event architecture

The script database is not a single linear mission list. The public code analysis reports:
- **502 programs** launched by the engine from their own mission data (trigger areas and state lists);
- **166 programs** launched at map locations;
- **47 programs** referenced by the story-flow program `story000`;
- **4 programs** started by another script.

These are launch-route counts, not guaranteed mutually exclusive buckets. The source explicitly says mission order is distributed across mission data and `story000`, not stored in one chronological table. Source: https://leonidapedia.wiki/code/how/mission-flow

### Story flags

The public flag index exposes **729 rows**, of which **53 are named**, with **3,711 tests**, **860 sets** and **440 clears**. The complete index-level count catalogue is [data/story-flag-catalog.json](./data/story-flag-catalog.json). One row is an unknown/aggregate bucket and is not treated as a literal flag key.

High-frequency chapter flags:
| Flag | Tests | Programs |
|---|---:|---:|
| `FlowChapter1` | 125 | 44 |
| `FlowChapter2` | 164 | 46 |
| `flowchapter3` | 160 | 46 |
| `flowchapter4` | 158 | 46 |
| `flowchapter5` | 160 | 47 |

`UNLOCK_IS_UNLOCKED` is called 206 times in 10 programs and is separate from story flags. This means mission prerequisites must be reconstructed from both flag checks and unlock checks, then joined with the mission's world-data launch definition. The index-level counts alone do not prove chronological order or every unlock edge. Source: https://leonidapedia.wiki/code/flags

### The story-flow library `story000`

`story000` is a 1,088-function / 46,977-line story-mode library. Its program summary shows several important responsibilities:
- It maps story flags to contact states: Tyrone responds to `FlowDealerSummonUnlocked` / `FlowPlayerSoldToDealer`; Yasmani responds to `FlowCubanSummonUnlocked` / `FlowPlayerSoldToCuban`.
- It reads `FlowChapter1`, `FlowChapter2` and later chapter flags to choose a state passed to an unnamed engine native.
- It controls the Tourist Trap text variant when the in-game hour is 10:00–16:00.
- It queues delayed follow-ups: one Jason event at (-2513.6, -2999.3, 11.6) two in-game hours after a story event; Lucia follow-ups at (-373.4, 206.2, 2.6), at midnight the next in-game day after `FlowMoneyKidnapComplete`, and at 17:00.

This is strong evidence that the game uses a story-state/follow-up queue in addition to the mission programs' own state machines. It is not a single complete mission-order table. Source: https://leonidapedia.wiki/code/programs/story000

### Random and interactive events

**174 programs** carry an `IE_` mission key. Most are launched by the engine from mission-definition or location data; the program then runs a state machine using actor names supplied by world data. The engine's offer frequency and event selection are not determined by the script archive.

The same source reports:
- `VI_GET_SCRIPT_ENTITY_BY_NAME`: 123,713 calls;
- `VI_GET_SCRIPT_VEHICLE_BY_NAME`: 36,077 calls;
- `VI_GET_SCRIPT_PERSCHAR_BY_NAME`: 22,685 calls;
- `VI_GET_SCRIPT_AREA_BY_NAME`: 14,518 calls.

A useful correction: `_GET_RANDOM_INT_IN_RANGE` and `_GET_RANDOM_FLOAT_IN_RANGE` are tuning-table lookups, not random draws. Scripts that need actual random values use `System.Random`. Source: https://leonidapedia.wiki/code/how/random-events

### Spawn sets and map coverage

The code index reports **8,743 named ped/vehicle spawn sets**. It found 6,259 uses of 298 names in 245 programs, but most are not spawn-set lookups because some names collide with persistent-character hashes. One Game Modes helper maps 20 vehicle sets to fixed coordinates; the source interprets these as activity drop-off/display spots, not a population-zone map. The actual spawn-set-to-zone mapping lives in engine population data, not in scripts alone. Source: https://leonidapedia.wiki/code/how/spawn-sets

### Phone data limitation

`IS_PED_RUNNING_MOBILE_PHONE_TASK` is called 526 times in 168 programs. Scripts use it to avoid interrupting characters using a phone or to gate interactions. Apps, contacts and message threads are interface data driven by the engine; the public script summaries do not map every message thread to the script that sends it. Source: https://leonidapedia.wiki/code/how/phone

The combined counts and limitations are also recorded in [data/script-architecture-audit.json](./data/script-architecture-audit.json).

## Full text, dialogue and game-data corpora

The script archive is only one part of the available source material. The published download index lists **23 transcript/text archives totalling 895 MB** and a separate **485 MB SQLite database with 52 tables and 9,876,688 rows**. These are source-published counts for Xbox/PS5 build 1.0.2.1, not independently re-counted archive contents.

### Text datasets identified

| Dataset | Rows / lines | Size | What it contains |
|---|---:|---:|---|
| Multilingual dialogue script | 1,886,057 rows; 134,711 English-US dialogue lines | 111 MB | Line IDs, conversation keys, labels, speakers/listeners and 13 language variants |
| Ambient voice lines | 856,768 | 41 MB | Pedestrian, shopkeeper, police and gang ambient speech |
| Police radio | 1,156,480 | 120 MB | Dispatcher transcripts, slots and vocabulary |
| In-game phone | 8,264 | 6.6 MB | Threads, texts, contacts, calls and apps with timing/story points |
| In-game news and social | 5,598 | 22 MB | 340 news articles, 3,005 social accounts, 2,176 posts and 14,479 comments |
| Readables | 3,419 | 8.7 MB | Documents, magazines, emails, help/tutorial text and in-game game text |
| Radio transcripts | 5,034 | 7.4 MB | DJ links, adverts, station IDs, news, podcasts and talk shows |
| Story data | 1,672 | 2.5 MB | Missions, chapters, cutscenes, characters, objectives and fail lines |
| TV/video | 1,265 | 474 KB | Video inventory, titles, channels and subtitles |
| Per-language text packs | 13 packs, about 579k strings each | 37–49 MB each | Every string in each language plus dialogue subtitles; Traditional Chinese reports zero dialogue subtitle lines |
| Text-table index | 203,556 | 16 MB | 30,511 text tables, archive/language mapping and label-hash dictionary |

The per-language packs are separately indexed for German, English-US, Spanish-ES, Spanish-MX, French, Italian, Japanese, Korean, Polish, Portuguese-BR, Russian, Simplified Chinese and Traditional Chinese. The German pack alone reports 579,260 strings plus 134,711 dialogue subtitle lines. Exact archive URLs, row counts, file sizes and ingestion status are recorded in [data/source-corpus-inventory.json](./data/source-corpus-inventory.json).

### Separate mission-dialogue audio archive

The source manifest also lists `gta6-dialogue-all.zip`: **1,186 files / 2.906 GB**, containing one AAC/M4A reel per mission and a cue sheet per mission with start/end times, speaker and the corresponding line in all 13 languages. This is separate from the 111 MB JSONL/CSV dialogue-text archive and is not included in the 23 transcript/text download-page count. It is identified but not ingested; the manifest SHA-256 is recorded in [data/source-corpus-inventory.json](./data/source-corpus-inventory.json).

### Full SQLite data model

The 485 MB SQLite archive contains 52 joined tables. Relevant text/script tables documented in its schema include:
- `dialogue`: 134,618 line records with speaker, mission and 13 language columns;
- `strings`: 7,530,381 records from all text tables and 13 languages;
- `police_radio`: 1,067,787 transcript rows;
- `ambient_lines`: 856,768 rows;
- `phone_messages`: 7,498 messages;
- `phone_threads`: 193 conversations;
- `readables`: 726 documents;
- `radio_transcripts`: 2,796 transcripts;
- `social_posts`: 2,176 posts;
- `news_articles`: 340 articles;
- `script_programs` and `program_summaries`: 746 each.

Some row counts differ between the per-archive export and the SQLite schema (for example dialogue 134,711 English-US lines in the dialogue ZIP versus 134,618 rows in the SQLite `dialogue` table). These are different source representations and must be reconciled by IDs and export rules, not silently treated as identical. The full database also includes 9,374 entities and 23,965 typed entity-graph edges.

### Ingestion status — explicit blocker

The public download pages are readable, but the current connected retrieval path cannot ingest the binary source archives: the 111 MB dialogue ZIP returned `content_too_large`; the 84 MB script ZIP and the 1.8 MB VM-data ZIP returned `target_unreachable`. The 485 MB SQLite ZIP is identified but not downloaded. Therefore:
- The 746-row program metadata index is fully catalogued, but the 746 raw pseudo-code bodies have **not** been read end-to-end.
- The 756 VM JSON exports and 1,310,990 native call-site rows have **not** been ingested.
- The 134k dialogue lines, 7.53m strings and 23 text archives have **not** been analyzed line-by-line.
- Existing findings are targeted source-page inspections and index-level analyses, not a complete raw-corpus audit.

This is recorded in [data/source-corpus-inventory.json](./data/source-corpus-inventory.json). The source landing pages are [scripts and code](https://leonidapedia.wiki/downloads/scripts-and-code), [transcripts and text](https://leonidapedia.wiki/downloads/transcripts-and-text), [game data](https://leonidapedia.wiki/downloads/game-data), and [data-use documentation](https://leonidapedia.wiki/downloads/use-the-data).

## Metadata coverage across all 746 catalogued programs

The normalized catalog reconciles exactly to the published totals: **582,740 functions** and **15,102,712 pseudo-code lines**. System tags are non-exclusive; one program can belong to several systems.

| System tag | Programs |
|---|---:|
| missions | 598 |
| player | 486 |
| audio | 63 |
| time | 24 |
| misc | 22 |
| ui | 18 |
| weapons | 7 |
| world | 5 |
| vehicles | 4 |
| peds | 3 |
| economy | 2 |
| stats | 1 |
| weather | 1 |
| wanted | 3 |

The time tag identifies programs that call time-related natives; it does not mean all 24 contain time-of-day gates. Some use frame timers, cooldowns or date helpers. Conversely, Hunter Contact has calendar-date checks while its program metadata is tagged only as player.

### Largest programs by pseudo-code size

| Program | Functions | Pseudo-code lines |
|---|---:|---:|
| Shared mission script (Cash Injections, Amateur Hour, Fully Catered + 85 more) | 26,225 | 624,353 |
| Game Modes | 23,161 | 454,741 |
| Shared mission script (Elimination Races, Oval Track Races, Dirt Track Races + 3 more) | 8,874 | 319,023 |
| Shared mission script (dancer / DJ Tip / Y Hotel scene groups) | 6,301 | 169,147 |
| Unnamed script (244,494 instructions) | 5,577 | 116,631 |
| Arcade Game Survivor | 5,125 | 98,591 |
| Vehicle Tip | 3,476 | 68,837 |
| Act Hub | 1,271 | 52,732 |
| Unnamed script (106,619 instructions) | 2,280 | 50,989 |
| Vehicle Racing | 1,130 | 36,121 |

This distribution shows that a large portion of the program database is concentrated in shared systems and generic activity frameworks rather than one-script-per-mission files. The body-level audit should therefore prioritize the shared mission libraries, Game Modes, World Events, story000, Act Hub and the schedule/population data they call.

## Count reconciliation — do not conflate these numbers

- **746** is LeonidaPedia's published count of decompiled script programs.
- **745** is Kerosene's count of entries in `script_story000_master.rpf`.
- **2,116** is Kerosene's name table of script programs plus named layout entries; 94 hash-only entries are explicitly omitted from that name table.
- **3,072** is the archive listing line/entry count, not the number of scripts.
- **756** is the number of files in the structured VM export archive, not the number of executable scripts.
- The base `script.rpf` and story pack `story000_script.rpf` are distinct archives. The published story archive is approximately 78 MB; the base script archive approximately 4 MB.

These are different layers and extraction products. They are not necessarily contradictions, but the 745/746 difference still needs a program-name/hash-level reconciliation.

## Script database findings relevant to the world model

### Clock and calendar

The VISE 1.0.2.1 audit reports:
- `CClock` uses **5,000 ms per in-game minute**, implying **120 real minutes per 24-hour in-game day** when that clock scale is active.
- The supported date range is reported as 1970-01-01 through 2499-12-31.
- Month values are zero-indexed (0–11); day-of-month values are 1-based.
- A night predicate is reported as `skyTimeOfDay >= 0.75 || skyTimeOfDay <= 0.25`, corresponding to 18:00–06:00.

This conflicts with the earlier community stopwatch estimate of approximately 144 real minutes per game day. The 120-minute figure is currently the stronger low-level clock implementation report, but it still needs a controlled in-game stopwatch test and should not be silently blended with the earlier estimate.

### Weekday and calendar APIs

The script-native index adds a finding that was missing from the first pass:
- `GET_CLOCK_DAY_OF_WEEK`: 14 call sites across 5 programs.
- `GET_CLOCK_DAY_OF_MONTH`, `GET_CLOCK_MONTH` and `GET_CLOCK_YEAR`: 160 calls each across 25 programs.
- `_BUILD_DATE`: 207 calls across 27 programs; `_ADD_TO_DATE`: 176 calls across 16 programs; `GET_POSIX_TIME`: 35 calls across 3 programs.

The five weekday callers are now identified:
1. **Shared mission script (Cash Injections, Amateur Hour, Fully Catered + 85 more)** — 7 calls.
2. **Game Modes** — 4 calls.
3. **Shared mission script (untitled scene groups around the dancer / DJ Tip / Y Hotel)** — 1 call.
4. **Vehicle Tip** — 1 call.
5. **Vehicle Racing** — 1 call.

The most important result is in **Game Modes**:
- `func_E60FD` compares the current weekday with a stored target weekday and returns a match flag.
- `func_E6159` computes the forward day difference to a stored target weekday (wrapping over seven), adds that many days to `VI_GET_CLOCK_EPOCH_SECONDS` using `_ADD_TO_DATE`, and applies the result with `SET_CLOCK_DATE`.
- `func_15C3D6` has a related branch that advances the date by one day when the current weekday differs from the stored target.
- The shared mission library also stores weekday values in header data; Vehicle Tip and Vehicle Racing copy the current weekday into their state.

This is direct code evidence that GTA VI supports weekday-based recurring scheduling and can advance the in-game date to the next scheduled weekday. It does **not** prove that the phone exposes a calendar, establish whether weekday zero is Sunday or Monday, or show that Rita/Grayson uses this mechanism. None of the five callers is Hunter Contact or a named Rita script.

The condition-index count of three explicit date checks is a different measurement from native call counts: date getters and date arithmetic can be used without a direct date-comparison gate. The three explicit date checks are in Hunter Contact and test year, month and day; the public condition index does not publish their exact constants.

### Seasons and weather cycle

The VISE audit reports script-visible weather-season functions:
- set season by a JOAAT32 season hash;
- set season day by a cycle-entry hash (not a plain integer);
- set season and cycle entry together;
- query the current season hash;
- query the current weather-cycle entry hash;
- query an integer season-day / cycle-offset counter.

The weather system therefore has a season and an internal day/cycle-entry concept. This does **not** by itself establish that the game's astronomical daylight duration changes with the season, nor does it reveal calendar boundaries or sunrise/sunset times.

### Time/date condition counts

LeonidaPedia's condition index reports **17,594 condition checks across 630 scripts**, including:
- 358 time-of-day checks;
- 72 weather checks;
- 3 calendar-date checks;
- 9,339 character checks;
- 3,318 story-progress checks;
- 2,353 player-action/state checks;
- 1,064 weapon checks;
- 772 entity/person/vehicle/object checks;
- 177 outfit checks;
- 93 tuning-value checks;
- 45 vehicle-kind checks.

These are condition-check counts, not counts of unique scripts or unique events. The three date checks are reported in the Hunter Contact script family; their exact branch semantics still require source-level inspection.

### Clock usage across scripts

The time-native table reports **31 time natives and 35,820 calls**. The separate `_GET_HOUR_AS_DAY_FRACTION` native has 37 calls in nine programs and normalizes a clock time to a 0..1 day fraction. Particularly relevant counts:
- `GET_CLOCK_HOURS`: 508 calls in 106 programs; the full caller list is stored in [data/time-native-callers.json](./data/time-native-callers.json).
- `GET_CLOCK_MINUTES`: 337 calls in 81 programs; `GET_CLOCK_SECONDS`: 192 in 35 programs.
- `GET_CLOCK_DAY_OF_MONTH`, `GET_CLOCK_MONTH` and `GET_CLOCK_YEAR`: 160 calls each in 25 programs.
- `GET_CLOCK_DAY_OF_WEEK`: 14 calls in five programs.
- `SET_CLOCK_TIME`: 159 calls in 43 programs; `SET_CLOCK_DATE`: 8 in four programs; `PAUSE_CLOCK`: 185 in 54 programs.
- `VI_GET_CLOCK_EPOCH_SECONDS`: 469 calls in 37 programs, used as an absolute clock for cooldowns.
- `GET_MILLISECONDS_PER_GAME_MINUTE`: 9 calls in six programs; `_SET_MILLISECONDS_PER_GAME_MINUTE`: four calls in four programs.

### Season hashes and seasonal weather selection

The `_GET_CURRENT_SEASON` native is called 12 times across seven programs. Four season values can be resolved:
- Spring: `0x6A4FDBC9` (`joaat("Spring")`)
- Summer: `0x91F6D955`
- Autumn: `0x6C51F409`
- Winter: `0x3EAC282A`

A story mission's `setSeasonalWeather (func_20F9)` maps those seasons to opaque weather hashes `0x5C46EF51`, `0x939FDE02`, `0x73E28C8A` and `0x065B91AE`, respectively, then calls `SET_WEATHER_TYPE` with a 30-second transition. The weather hashes have not yet been resolved to display names.

`Discoverables::pickSeasonalStorm (func_10785)` is more specific: it saves the previous weather, selects one storm for summer and another for autumn, and uses a shared default thunderstorm for spring/winter, with a 90-second transition. This is a script-specific encounter rule, not the general weather-cycle algorithm. The normal weather cycle and season durations remain engine data. Source: https://leonidapedia.wiki/code/how/time-weather

### User-defined annual daylight model — implementation and validation

The project implements the requested model in `data/daylight-cycle.js`:
- 23 December: exactly 12 hours light / 12 hours dark;
- from 24 December: daylight increases daily;
- modelled maximum: 13.5 hours on 21 June (configurable; not a Rockstar-derived value);
- after 21 June: daylight decreases toward the next 23 December anchor.

An annual rollover defect was found during this audit: the first implementation treated dates after 23 December as belonging to the following summer cycle, so the 23 December equality rule did not repeat correctly in later years. The cycle-year selection has been corrected and a regression test now checks the anchor for 2026, 2027, 2028 and 2030.

Validation: **six isolated Node.js tests passed** for the copied current model logic, including annual rollover and the 24-hour total. The repository's GitHub Actions run still fails before any test step is created (zero job steps / runner not assigned), so the repository CI result remains unverified. This model is an explicit user-defined simulation hypothesis; it is not evidence that the game engine itself implements a 23 December equinox. The world-tuning archive (weather types, cycles and forecasts) and full game-file index are now listed as high-priority sources for further validation.

### The day-fraction native is not a daylight model

`_GET_HOUR_AS_DAY_FRACTION` converts clock time to a normalized fraction from 0 to 1; it is called 37 times in nine programs. Examples include:
- `Haunted Warehouse::func_FA0B`: night is fraction ≤ 0.25 or ≥ 0.75 (approximately 18:00–06:00); the mission also sets the clock to 00:00 and pauses it.
- `Climbing the Cellerichain::func_FE4`: at fraction ≥ 0.8 or ≤ 0.25, it sets the clock to 05:00; another state compares 06:30 and 23:00.
- A shared mission helper uses 17:30, 21:00, 05:00 and 07:30 boundaries to advance the clock.

This native normalizes a clock value; it does not calculate the sun's position, sunrise, sunset or annual daylight duration. Those fixed thresholds are local script definitions, not proof that the sun rises at 06:00 and sets at 18:00 in every season. The user-requested 23 December 12h/12h daylight anchor remains a configurable simulation hypothesis until the actual world-lighting or weather-cycle data is inspected.

### The clock rate is not constant across every script context

The engine-level CClock audit reports a 5,000 ms base duration per in-game minute, which implies 120 real minutes per full in-game day when that base rate is active. The script database reveals explicit overrides:
- **Buck Me**, `func_9F86:135`: writes **6,000 ms/minute**, equivalent to 144 real minutes per full game day.
- **Quit Your Job, Sell Your House**, `func_A3E3:34-36`: writes **2,000 ms/minute** when the current hour is before 12:00 and a mission-state guard passes, equivalent to 48 real minutes per game day. A later branch can pause the clock at/after 17:00.
- **Arcade Game Survivor**, `func_32DB5:2`: writes a dynamic value `arg0->f_38 / 660`.
- **Shared mission scene library**, `func_FD559:75`: writes a dynamic value `arg0->f_F0` when scene/state checks pass.

This gives a code-grounded explanation for the community's 144-minute stopwatch reports: Buck Me explicitly selects 6,000 ms/minute. It is not safe to treat 5,000 ms as a universal rate. The exact restore/default behavior is not established for all four setter callers.

Weather also has its own call graph: **18 weather natives and 394 calls**. `GET_RAIN_LEVEL` is used 72 times in 43 programs; `SET_WEATHER_TYPE` 89 times in 38; `_SET_WEATHER_TYPE_NOW` 48 times in two; and `_GET_CURRENT_SEASON` 12 times in seven.

The full selected call graph and evidence are recorded in [data/time-weather-script-audit.json](./data/time-weather-script-audit.json). The native caller file marks partial top-100 lists explicitly; it must not be mistaken for the 12 MB native call-site export.

This confirms that scripts actively read, pause, set and calculate against the clock. The displayed world clock may stop, jump or run at a different rate during scripted set pieces. Seasonal daylight tests must record whether the clock is free-running, paused or under a script-specific rate override.

### Additional findings from the 106-program clock-hour caller pass

The targeted pass surfaced several additional code-backed behaviors:
- **Business opening windows:** Buck Me's bank is open 09:00–17:00, with staff arriving from 08:53; Sinfrontera National Bank (script 2) uses the same 09:00–17:00 window.
- **Dialogue and scene variants:** Cuban Contact has separate greeting windows at 23:00–04:00, 20:00–23:00 and 04:00–10:00; Top Billing (script 2) labels 04:00–21:00 as day; Girls' Trip (script 2) treats 18:00–07:59 as night.
- **Clock control:** Mami Knows Best pauses after 18:30 except while the cinematic idle camera is showing; Another Life pauses after 10:33 when the idle camera is not showing; Lawyer Up / Pool Day pauses after 11:45 and has a stage threshold at 12:29.
- **Mission opportunities and deadlines:** Hunter Contact caps full-value sales at three carcasses per in-game day; Switch Opportunity Tattoo measures a two-in-game-hour wait; Smuggler Delivery Mission compares a stored date with the current clock date.
- **NPC and ambient behavior:** Mechanic Contact may select Moses' night activity from 23:00–04:00; Ride or Die has a 23:00–10:00 branch; the Merman scene responds to rain level above 0.1; another street scene gives rain dialogue priority over the clock-based line.
- **Day/night scene staging:** First Impressions uses a 19:00–07:00 keypad branch; Clear Skies uses 08:00–16:59; Motel Ambulance adds its extra scene vehicle and props from 05:00–20:00; the car-owner street scene uses a 06:00–20:00 window.

These are separate script-level rules, not one shared definition of day/night. Thresholds differ by mission, scene and character.

### Code-grounded schedule and environment gates

The condition corpus and the inspected program pages expose these distinct mechanisms. They must not be collapsed into one universal NPC schedule:

| Program / scene | Verified gate | Script effect |
|---|---|---|
| Game Modes | Current weekday versus a stored target weekday | Calculates the next matching weekday and advances the game date; a related helper advances one day when the target differs. |
| Hey Arnold! (script 2) | 07:30–17:30 | Loads/unloads an IPL, toggles a beer prop and changes the character's alternate position outside the window. |
| Ride or Die | 23:00–10:00 | Sends a scene event and activates population control in a 100-unit sphere near script coordinates (-675.3, 1234.2, 2.8). |
| Regions | 12:00–19:00; another branch uses hour <18 or >3 | Changes region states based on the real clock plus story flags. |
| St Lucia Lighthouse ghost ship | 20:00–05:00 | If no storm is active, starts a season-selected thunderstorm over 90 seconds. |
| Andy greeting | 21:00–04:00 and 04:00–09:00; rain checked first | Selects one of three greeting branches. |
| Race commentary | 06:00–11:59, 12:00–17:59, 18:00–05:59 | Selects morning/afternoon/evening dialogue; heavy rain has a separate branch. |
| José Bermúdez bar scene | Ends at 23:00 or when rain exceeds its threshold | Terminates the post-Russo scene. |
| Vicki public show | 15:00–18:00 on the same in-game day as Girls' Trip completion | Provides a same-day post-mission opportunity. |
| Doggie Bag (script 2) | Weather-state checks | Forces/holds a dry weather state during the scene and assigns recorded walking routes for Jason and Lucia. |
| Hunter Contact | Three explicit date checks: year, month and day | Calendar-date gate; the public condition index does not expose the compared constants. |

The 746-row metadata catalog has **24 programs tagged with time-related natives**, but that tag includes timers, cooldowns and clock bookkeeping—not only time-of-day gates. Separately, all **106 programs listed as callers of `GET_CLOCK_HOURS`** were inspected through their public program-summary pages: 106/106 summaries were retrieved, 93 expose a Conditions section, and 41 contain clock/date/weather/season-related wording. Those 41 are not all confirmed gates; some matches are incidental or cooldown-related. The curated [34-entry clock-hour gate catalogue](./data/clock-hour-gates.json) separates business hours, scene variants, dialogue windows, clock pauses, daily caps, deadlines and weather responses. The raw per-program summaries are in [data/clock-hour-program-audit.json](./data/clock-hour-program-audit.json).

This is a full summary-page pass for the 106 `GET_CLOCK_HOURS` callers, **not** a line-by-line inspection of every function in those 106 programs or of all 746 programs. Exact function-level evidence is included where the public summaries expose it; unresolved helper behavior remains marked unknown.

### What is not established yet

No inspected source in this audit establishes:
- a global in-game date/weekday display;
- a verified rule that 23 December has exactly 12 hours of daylight and 12 hours of darkness;
- an extracted sunrise/sunset or day-length curve; the current script sources establish clock/date/weekday and weather-season APIs, but not the astronomical daylight calculation;
- the exact annual daylight curve or a GTA VI sunrise/sunset calculation;
- the real-world month boundaries for the four weather seasons;
- that every NPC schedule index entry has a fully extracted route and time table; spawn/population placement is also data-driven outside the mission-script corpus.

## User-requested daylight model

The map now has a separately labelled **user-defined hypothesis**:
- 23 December: 12.00 h light / 12.00 h dark;
- from 24 December: daylight increases;
- 21 June: provisional model peak of 13.50 h light / 10.50 h dark;
- by 22 December: the model falls to just under 12 hours of daylight before returning to the 23 December equal-day/night anchor.

The 13.50-hour peak and 11.99-hour pre-anchor minimum are adjustable simulation parameters. They are not script-derived facts. The model exists to support planning and trigger analysis until the underlying game data or controlled gameplay captures establish the actual curve.

## Next ingestion and audit steps

1. Obtain the 84 MB decompiled-program archive and the 447 MB structured VM export from LeonidaPedia into an authorized analysis workspace.
2. Verify archive checksums against LeonidaPedia's download catalog; record source build and extraction date.
3. Parse every program into a normalized index: program name/hash, functions, string refs, native refs, globals/statics, called programs, flags read/written, time/date/weather/season gates.
4. Reconcile all 745/746 program names and 2,116 layout/program rows by hash, not by display name alone.
5. Search all 746 program bodies and VM exports for clock/date/season/weather/daylight/sunrise/sunset and NPC schedule references; retain function names, source offsets and surrounding control flow.
6. Cross-link each result to Quest Tree nodes, dialogue IDs, NPC schedule packs and map evidence. Never create map coordinates from script names alone.
7. Run tests and browser validation after ingestion. The GitHub Actions runner assignment failure previously prevented the tests from executing; it was not a passing test result.

## Verification status

This document is a source inventory and a bounded audit of published metadata. It is **not** a claim that every one of the 746 decompiled script files has been inspected. The full code-level pass remains blocked on ingestion of the published archives into the analysis workspace.
