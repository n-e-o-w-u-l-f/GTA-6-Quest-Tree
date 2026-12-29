// Research ledger for Leonida's in-world clock, calendar and seasonal progression.
// Status values identify evidence type, not certainty. Never promote a hypothesis
// to a gameplay prerequisite without reproducible testing.
export const WORLD_TIME_EVIDENCE = Object.freeze([
  {
    id: "phone-clock",
    topic: "clock",
    status: "IN_GAME_UI",
    finding: "The phone home screen shows current in-game time and temperature beside the weather.",
    scope: "Current play session",
    source: "https://gtaviceguides.com/guides/gta-6-weather-and-time-of-day/",
    note: "The game continues running while the phone is open."
  },
  {
    id: "pause-map-clock",
    topic: "clock",
    status: "IN_GAME_UI",
    finding: "The pause-menu map shows the current in-game time in its upper-left corner.",
    scope: "Current play session",
    source: "https://gtaviceguides.com/guides/gta-6-weather-and-time-of-day/",
    note: "Useful for recording exact time when testing location- or time-gated events."
  },
  {
    id: "weather-sunset-forecast",
    topic: "calendar-season",
    status: "IN_GAME_UI",
    finding: "The Weather app reports current conditions, hourly forecast, two-day outlook and local sunset time.",
    scope: "County-specific weather screen",
    source: "https://www.gtabites.com/guides/gta-6-phone-apps",
    note: "Record county, current temperature, hourly forecast, sunset and chapter together."
  },
  {
    id: "time-rate",
    topic: "clock",
    status: "REPORTED_OBSERVATION",
    finding: "The engine-level CClock base rate is reported as 5,000 ms per game minute (120 real minutes per full in-game day), but scripts can override it. Buck Me writes 6,000 ms/minute (144 real minutes/day); Quit Your Job, Sell Your House writes 2,000 ms/minute (48 real minutes/day) before noon under a mission-state guard. Arcade Game Survivor and a shared scene library use dynamic values.",
    scope: "Engine base rate plus mission/script-specific clock-rate overrides",
    source: "https://leonidapedia.wiki/code/app?p=hash_26d72e132872f6d7&f=9F86&find=%400x03CD7780",
    note: "The 144-minute community stopwatch estimate now has a plausible code-grounded explanation: Buck Me explicitly sets 6,000 ms per game minute. Do not treat 5,000 ms as universal. Record active mission, scene and clock-rate context in every stopwatch test; restore behavior is not fully established for every setter."
  },
  {
    id: "no-general-calendar",
    topic: "weekday",
    status: "UNKNOWN",
    finding: "No general-purpose world calendar or weekday display has been reliably documented on the phone or pause map. Separately, the script-native index confirms that the engine exposes GET_CLOCK_DAY_OF_WEEK; its use is recorded below.",
    scope: "Player-facing UI versus engine clock API",
    source: "https://www.gamestar.de/artikel/gta-6-wie-viele-monate-vergehen-im-spiel,3465546.html",
    note: "A missing UI calendar does not mean the engine lacks a weekday. The five callers are Game Modes, Vehicle Tip, Vehicle Racing and two shared script libraries; none is a named Rita/Grayson script. Confirm weekday numbering before treating Rita's Tuesday line as a verified weekly schedule."
  },
  {
    id: "rita-tuesday-cemetery",
    topic: "weekday",
    status: "REPORTED_OBSERVATION",
    finding: "Rita's reactive fortune-telling dialogue reportedly says she manifests in the graveyard every Tuesday night and mentions Terrence.",
    scope: "Rita, Grayson; night visit",
    source: "https://www.reddit.com/r/GTA/comments/1ykdbom/manifesting_in_the_graveyard/",
    note: "Candidate weekly schedule clue. Test the cemetery on Tuesday night and compare with other nights; verify exact Rita dialogue and any linked Celerica/manifestick condition."
  },
  {
    id: "tenebrae-lux-calendar",
    topic: "calendar-date",
    status: "IN_GAME_UI",
    finding: "The Tenebrae Lux bunker minigame has a wall calendar with six puzzle dates: October 11, 14, 20, 23, 27 and 30.",
    scope: "JoySystem minigame only",
    source: "https://gta.guide/gta-6/guides/tenebrae-lux-phone-puzzle",
    note: "Puzzle-local dates. No evidence yet that they map to the open-world calendar."
  },
  {
    id: "lucia-birthday-anchor",
    topic: "calendar-date",
    status: "INFERENCE",
    finding: "Lucia's driver's license reportedly gives 20 November 2000 as her date of birth; reporting infers she has just turned 26 at the story opening, suggesting approximately 23 November 2026.",
    scope: "Story opening, inferred",
    source: "https://www.vice.com/en/article/how-old-are-jason-and-lucia-in-gta-6/",
    note: "A useful candidate date anchor, not a displayed current-date field. Validate against exact dialogue, document images and chronology."
  },
  {
    id: "script-date-check",
    topic: "calendar-date",
    status: "EXTRACTED_CODE_REPORT",
    finding: "LeonidaPedia reports three explicit year/month/day condition checks in the Hunter Contact script, based on GTA VI Xbox v1.0.2.1 file/decompilation analysis.",
    scope: "One mission script; not proof of a visible global calendar or a full weekday cycle",
    source: "https://www.leonidapedia.wiki/systems/conditions?kind=date",
    note: "The game scripts can read calendar fields. Identify the exact condition and branch in the source function before assigning a date-gated quest or using it to infer the global current date."
  },
  {
    id: "four-season-weather-config",
    topic: "season",
    status: "EXTRACTED_DATA_REPORT",
    finding: "A game-data database reports four configured weather seasons: Winter, Spring, Summer and Autumn. Its indexed schedule counts are 109, 104, 111 and 106 entries respectively; storm/hurricane entries differ by season.",
    scope: "Weather profile configuration, not yet a real-world month mapping",
    source: "https://www.thatsgta.com/database/weather/seasons/",
    note: "The seasonal lists are real game data structure. The page does not establish exact calendar dates, duration, current season at story start or a month-by-month schedule."
  },
  {
    id: "ghost-ship-season-night-gate",
    topic: "time-weather-trigger",
    status: "EXTRACTED_CODE_REPORT",
    finding: "The St Lucia Lighthouse ghost-ship script reportedly runs from 20:00 to 05:00; if no thunderstorm exists, it triggers one and selects the storm type by season.",
    scope: "St Lucia Lighthouse ghost-ship event",
    source: "https://www.leonidapedia.wiki/systems/conditions?kind=time",
    note: "A direct example of a combined time-of-day plus season-dependent event. Test exact trigger, story flag and repeatability."
  },
  {
    id: "jose-bar-time-weather-gate",
    topic: "time-weather-trigger",
    status: "EXTRACTED_CODE_REPORT",
    finding: "The post-Russo-bunkers José Bermúdez bar scene ends from 23:00 or when rain intensity passes the reported threshold.",
    scope: "José Bermúdez post-Russo scene",
    source: "https://www.leonidapedia.wiki/systems/conditions?kind=time",
    note: "A combined clock/weather gate can remove a dialogue opportunity. Capture before 23:00 and in dry weather when testing."
  },
  {
    id: "npc-dialogue-clock-windows",
    topic: "npc-schedule",
    status: "EXTRACTED_CODE_REPORT",
    finding: "Extracted script conditions report NPC/dialogue variants for Andy at 21:00–04:00 and 04:00–09:00; a world-scene encounter has a 03:00–07:59 line window. Other scripts branch by day/night.",
    scope: "Several NPC greetings and world-scene dialogue functions",
    source: "https://www.leonidapedia.wiki/systems/conditions?kind=time",
    note: "These are dialogue/time windows, not proof of full NPC patrol paths. Rain checks can override the time-specific line."
  },
  {
    id: "phone-message-hour-windows",
    topic: "phone-notification-schedule",
    status: "EXTRACTED_CODE_REPORT",
    finding: "The story/phone flow graph contains messages and calls queued for hour windows, including 03:00–06:00, 06:00–20:00, 07:00–23:00, 23:00–03:00 and 23:00–07:00.",
    scope: "Phone message and call delivery",
    source: "https://www.leonidapedia.wiki/systems/conditions?kind=time",
    note: "A message not arriving immediately may be waiting for its permitted clock window. Log message ID, sender, character, chapter and current time before advancing the clock."
  },
  {
    id: "vicki-same-day-performance-window",
    topic: "deadline-time-window",
    status: "GUIDE_DOCUMENTED",
    finding: "Vicki's public performance at Delights Cabaret is reported to be available from 15:00 to 18:00 on the same in-game day that the player completes Girls' Trip.",
    scope: "Chapter 2, Delights Cabaret, after Girls' Trip",
    source: "https://games.gg/grand-theft-auto-vi/guides/nude-scenes-gta-6/",
    note: "A useful controlled example of a same-day opportunity. Compare the map icon's deadline marker with actual availability after sleeping or advancing the clock."
  },
  {
    id: "npc-schedule-index",
    topic: "npc-schedule",
    status: "EXTRACTED_INDEX_REPORT",
    finding: "A community database indexes 4,861 named NPC/place/animal/vehicle schedules across 37 districts, 226 groups and 219 schedule packs. It says actual schedule times, ped models and positions are stored in separate schedule files not included in that index.",
    scope: "NPC and world population schedule index",
    source: "https://six.mics.dev/locals?role=Stripclub",
    note: "The index provides district, group and internal tile-code names, but not route coordinates or time windows. Extract the referenced schedule packs next; only then can we reconstruct NPC day plans and patrol routes."
  },
  {
    id: "hourglass-expiring-opportunity",
    topic: "deadline-icon",
    status: "REPORTED_UI_MEANING",
    finding: "An hourglass/clock marker on a mission or activity indicates a time-limited opportunity that may expire; it is distinct from a simple time-of-day opening window.",
    scope: "Map mission/activity icons",
    source: "https://zero1gaming.io/guides/gta-6-skip-time-sleep-and-pass-the-hours",
    note: "Do not sleep through an hourglass opportunity before recording it. Record the icon, first-seen time, deadline behavior and whether it is story-clock or same-day limited."
  },
  {
    id: "sunset-season-model",
    topic: "season",
    status: "INFERENCE",
    finding: "Reported sunset times change across chapters: about 18:15 early, about 19:45 mid-story and about 19:30 late-story. Real-Miami comparisons can fit more than one seasonal window.",
    scope: "Chapter progression",
    source: "https://www.gamestar.de/artikel/gta-6-wie-viele-monate-vergehen-im-spiel,3465546.html",
    note: "Published interpretations conflict: one estimates roughly February–September, another November–April. Sunset alone cannot resolve the year/month because similar sunset times recur. Cross-check temperature, weather, daylight-saving shift and story chronology."
  },
  {
    id: "script-clock-implementation",
    topic: "clock",
    status: "EXTRACTED_NATIVE_AUDIT",
    finding: "VISE's GTA VI 1.0.2.1 reverse-engineering audit reports CClock at 5,000 ms per in-game minute, a 120-real-minute full game day at the base rate.",
    scope: "Clock implementation / build 1.0.2.1",
    source: "https://letilav0.github.io/VISE/",
    note: "This conflicts with a community stopwatch estimate of 144 real minutes per day. Treat the native audit as the stronger implementation lead, but confirm with a controlled gameplay measurement."
  },
  {
    id: "script-time-scale-overrides",
    topic: "clock",
    status: "EXTRACTED_CODE",
    finding: "Four scripts call _SET_MILLISECONDS_PER_GAME_MINUTE. Buck Me::func_9F86 writes 6000 ms/minute (144 real minutes per game day); Quit Your Job, Sell Your House::func_A3E3 writes 2000 ms/minute before 12:00 when its mission-state guard passes; Arcade Game Survivor::func_32DB5 uses arg0->f_38 / 660; a shared scene library::func_FD559 uses arg0->f_F0. The latter two are dynamic values.",
    scope: "Mission/minigame/scene clock-rate changes; base CClock rate is not universal",
    source: "https://leonidapedia.wiki/code/app?p=hash_90c5b8a2819b5387&f=A3E3&find=%400x03CD7780",
    note: "The Buck Me value explains why a 144-minute day may be observed in some gameplay contexts. Quit Your Job's 2000 ms/minute implies 48 real minutes per in-game day while active. Exact reset/default behavior is not established for all four callers. See data/time-weather-script-audit.json and data/time-native-callers.json."
  },
  {
    id: "script-clock-native-coverage",
    topic: "clock",
    status: "EXTRACTED_NATIVE_AUDIT",
    finding: "The 1.0.2.1 native index reports 31 time natives and 35,820 calls. GET_CLOCK_HOURS is used 508 times in 106 programs; GET_CLOCK_MINUTES 337 times in 81; GET_CLOCK_SECONDS 192 times in 35; day/month/year getters each 160 times in 25 programs; GET_CLOCK_DAY_OF_WEEK 14 times in five programs. PAUSE_CLOCK is called 185 times in 54 programs; VI_GET_CLOCK_EPOCH_SECONDS 469 times in 37.",
    scope: "Clock/date native call graph, not 35,820 time-of-day gates",
    source: "https://leonidapedia.wiki/code/app?natives=1&sys=time",
    note: "Many calls are timers, cooldowns or date arithmetic, not NPC schedule gates. data/time-native-callers.json contains caller inventories; four high-volume timer-native pages expose only partial top-100 caller lists."
  },
  {
    id: "script-weather-native-coverage",
    topic: "weather",
    status: "EXTRACTED_NATIVE_AUDIT",
    finding: "The native index reports 18 weather natives and 394 calls. GET_RAIN_LEVEL has 72 calls in 43 programs; SET_WEATHER_TYPE 89 in 38; _SET_WEATHER_TYPE_NOW 48 in two; _GET_CURRENT_SEASON 12 in seven.",
    scope: "Weather/season native call graph",
    source: "https://leonidapedia.wiki/code/app?natives=1&sys=weather",
    note: "The season getter is used by Discoverables to choose a seasonal thunderstorm; the ordinary weather cycle and season duration remain engine data."
  },
  {
    id: "clock-hour-program-audit",
    topic: "clock",
    status: "EXTRACTED_PROGRAM_SUMMARIES",
    finding: "All 106 programs listed as GET_CLOCK_HOURS callers were inspected through their public program summaries. 106/106 summaries were retrieved; 93 expose a Conditions section and 41 contain clock/date/weather/season-related wording. A curated 37-entry gate catalog separates business hours, scene variants, dialogue, clock pauses, daily caps, deadlines and weather responses.",
    scope: "Targeted program-summary audit of every GET_CLOCK_HOURS caller, not a function-by-function audit of all 746 programs",
    source: "https://leonidapedia.wiki/code/app?n=0x03CD0E10",
    note: "The complete summary dataset is data/clock-hour-program-audit.json and the curated 37-gate catalogue is data/clock-hour-gates.json. A clock-native call alone is not proof of an availability gate; cooldowns and elapsed-time bookkeeping are kept distinct."
  },
  {
    id: "season-hash-mapping",
    topic: "seasons",
    status: "EXTRACTED_CODE",
    finding: "The four current-season hashes are resolved: Spring 0x6A4FDBC9, Summer 0x91F6D955, Autumn 0x6C51F409, Winter 0x3EAC282A. A story mission's setSeasonalWeather maps them to opaque weather hashes 0x5C46EF51, 0x939FDE02, 0x73E28C8A and 0x065B91AE respectively, applied with a 30-second transition. Discoverables selects a summer storm and an autumn storm; spring/winter use a shared default thunderstorm, with a 90-second transition.",
    scope: "Season identity and two script-level seasonal weather selectors; normal weather cycle still engine data",
    source: "https://leonidapedia.wiki/code/app?p=hash_15642da03cfece9e&f=20F9",
    note: "The three non-Spring season hashes were matched against JOAAT season hashes. The four weather hashes remain opaque and are not given display names. See data/time-weather-script-audit.json."
  },
  {
    id: "day-fraction-native",
    topic: "daylight",
    status: "EXTRACTED_NATIVE_AUDIT",
    finding: "_GET_HOUR_AS_DAY_FRACTION is called 37 times in nine programs and converts a supplied clock time to a 0..1 day fraction. Examples: Haunted Warehouse treats <=0.25 or >=0.75 as night (approximately 18:00–06:00); Climbing the Cellerichain uses 0.8/0.25 thresholds and a separate 06:30–23:00 state window; shared mission code uses 17:30, 21:00, 05:00 and 07:30 boundaries.",
    scope: "Normalized clock-time arithmetic, not solar elevation or variable sunrise/sunset",
    source: "https://leonidapedia.wiki/code/app?n=0x03CCF8C0",
    note: "The native does not provide an annual daylight curve. Script-defined day/night windows vary by mission and must not be interpreted as the sun's actual rise/set times."
  },
  {
    id: "script-daylight-curve-not-found",
    topic: "daylight",
    status: "UNKNOWN",
    finding: "The inspected time-native reference exposes clock/date/weekday and clock-rate operations plus _GET_HOUR_AS_DAY_FRACTION (37 calls in nine programs), which converts a clock time into a 0..1 day fraction. It is not a solar-position or sunrise/sunset API. Scripts use fixed thresholds such as 06:00/18:00 and 05:00/20:00. No named sunrise, sunset, solar-elevation or annual daylight-duration API was found. The current 23 December equal-day/night curve is not established by these script natives.",
    scope: "Annual daylight curve and astronomical model",
    source: "https://leonidapedia.wiki/code/app?natives=1&sys=time",
    note: "Keep the user-requested 23 December 12h/12h anchor as a configurable hypothesis until game-engine data or controlled sunrise/sunset observations establish the real curve."
  },
  {
    id: "script-night-boundary",
    topic: "clock",
    status: "EXTRACTED_NATIVE_AUDIT",
    finding: "The VISE audit reports a night predicate using skyTimeOfDay >= 0.75 or <= 0.25, corresponding to 18:00–06:00.",
    scope: "Engine-level night classification",
    source: "https://letilav0.github.io/VISE/",
    note: "This is an engine time-of-day classification, not a proof that every NPC, mission or lighting event uses the same boundary."
  },
  {
    id: "script-calendar-range",
    topic: "calendar-date",
    status: "EXTRACTED_NATIVE_AUDIT",
    finding: "The VISE audit reports a supported game date range from 1970-01-01 through 2499-12-31, with month values zero-indexed (0–11) and day-of-month values one-indexed.",
    scope: "Clock/date implementation",
    source: "https://letilav0.github.io/VISE/",
    note: "A broad engine date range does not prove that the story uses every date or that a player-facing calendar exists."
  },
  {
    id: "script-weather-season-cycle",
    topic: "season",
    status: "EXTRACTED_NATIVE_AUDIT",
    finding: "The VISE audit identifies script-visible season and season-day functions: season is set/read by hash, season day uses a cycle-entry hash, and the engine exposes a season-day/cycle-offset counter.",
    scope: "Weather season and cycle system",
    source: "https://letilav0.github.io/VISE/",
    note: "This establishes a season/cycle interface, not the calendar mapping or a daylight-duration curve. No sunrise/sunset algorithm is established by this finding."
  }

  ,
  {
    id: "script-weekday-native",
    topic: "weekday",
    status: "EXTRACTED_NATIVE_AUDIT",
    finding: "GET_CLOCK_DAY_OF_WEEK has 14 call sites in five programs: Game Modes (4), a shared mission library (7), a shared scene library (1), Vehicle Tip (1) and Vehicle Racing (1). Game Modes::func_E6159 calculates the days until a stored weekday and advances the game date with _ADD_TO_DATE / SET_CLOCK_DATE; func_15C3D6 advances the date by one day when the current weekday differs.",
    scope: "Engine weekday API and recurring weekly date scheduler",
    source: "https://leonidapedia.wiki/code/app?p=gamemodes&f=E6159",
    note: "The game demonstrably has weekday-based scheduling. The five callers do not include Hunter Contact or a named Rita/Grayson script, so Rita's Tuesday line remains unverified as a weekly schedule. The numeric weekday mapping (Sunday-first or Monday-first) still needs confirmation."
  }

  ,
  {
    id: "weekly-date-scheduler",
    topic: "weekday",
    status: "EXTRACTED_CODE_REPORT",
    finding: "Game Modes::func_E6159 compares GET_CLOCK_DAY_OF_WEEK with a stored target weekday. If they differ, it computes the forward day delta (wrapping across seven), adds that many days to VI_GET_CLOCK_EPOCH_SECONDS via _ADD_TO_DATE, then calls SET_CLOCK_DATE. Game Modes::func_15C3D6 has a related one-day advance branch.",
    scope: "Game Modes shared scheduling helpers; exact user-facing event mapping still open",
    source: "https://leonidapedia.wiki/code/app?p=gamemodes&f=E6159",
    note: "This is direct code evidence of recurring weekday scheduling and automatic date advancement. It does not prove that the open-world NPC Rita uses this mechanism."
  }
]);
