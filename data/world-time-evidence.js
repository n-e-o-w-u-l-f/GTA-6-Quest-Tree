// Research ledger for Leonida's in-world clock, calendar and seasonal progression.
// Status vocabulary: IN_GAME_UI, REPORTED_OBSERVATION, INFERENCE, UNKNOWN.
// Do not turn a hypothesis into a gameplay prerequisite without reproducible testing.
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
    finding: "Reported time scale: approximately 1 in-game minute per 6 real seconds; one in-game hour per 6 real minutes; one in-game day per 2 hours 24 minutes.",
    scope: "Free-roam clock rate",
    source: "https://gtaguides.org/gta-6/interactive-map/guides/2248997/?site_lang=en",
    note: "Treat as a measured community value; verify against a stopwatch in a controlled save."
  },
  {
    id: "no-general-calendar",
    topic: "weekday",
    status: "UNKNOWN",
    finding: "No general-purpose world calendar or weekday display has been reliably documented on the phone or pause map.",
    scope: "Main open world",
    source: "https://www.gamestar.de/artikel/gta-6-wie-viele-monate-vergehen-im-spiel,3465546.html",
    note: "Do not infer a weekday merely from the time-of-day clock."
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
    id: "sunset-season-model",
    topic: "season",
    status: "INFERENCE",
    finding: "Reported sunset times change across chapters: about 18:15 early, about 19:45 mid-story and about 19:30 late-story. Real-Miami comparisons can fit more than one seasonal window.",
    scope: "Chapter progression",
    source: "https://www.gamestar.de/artikel/gta-6-wie-viele-monate-vergehen-im-spiel,3465546.html",
    note: "Published interpretations conflict: one estimates roughly February–September, another November–April. Sunset alone cannot resolve the year/month because similar sunset times recur. Cross-check temperature, weather, daylight-saving shift and story chronology."
  }
]);
