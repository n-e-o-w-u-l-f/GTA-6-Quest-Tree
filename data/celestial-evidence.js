// Celestial and astrology-related mystery evidence ledger.
// All community observations remain hypotheses until reproduced in a controlled save.
export const CELESTIAL_EVIDENCE = Object.freeze([
  {
    id: "dalton-virgo-room",
    title: "Dalton Island — Virgo constellation room",
    status: "COMMUNITY_OBSERVATION",
    location: "Dalton Island, underground light room",
    finding: "Ceiling light tubes are reported to form a Virgo-like star pattern; a lit circle on the floor glows orange when the player enters.",
    source: "https://www.reddit.com/r/GTAVIMystery/comments/1yd7eps/removed/",
    corroboration: "https://chatexploded.com/locations/dalton-island-constellation-room/",
    openQuestions: [
      "Is the pattern exactly Virgo, and which extra points are deliberate?",
      "Does the pattern or activation order change with time, weather, moon phase or story state?",
      "Does the floor projection encode map coordinates or a route?",
      "Does the Virgo Snapmatic horoscope's door language refer to the nearby locked door?"
    ]
  },
  {
    id: "dalton-light-cycle",
    title: "Dalton constellation lights — dimming and sequence",
    status: "COMMUNITY_OBSERVATION",
    location: "Dalton Island, constellation room",
    finding: "Players report that the lights dim until only two remain illuminated, then later return. A separate report describes a sweep sequence and an extra point.",
    source: "https://www.reddit.com/r/GTAVIMystery/comments/1ya9sjm/constellation_lights_dimming_to_only_show_2_lights/",
    corroboration: "https://www.reddit.com/r/GTAVIMystery/comments/1yfxwp1/big_entrance_potanciel_clue/",
    openQuestions: [
      "Measure the cycle duration with a real stopwatch and in-game clock.",
      "Check whether the sequence resets on leaving/re-entering, sleeping, changing character or changing weather.",
      "Record every light in order; distinguish normal animation from state-dependent behavior."
    ]
  },
  {
    id: "virgo-horoscope-door",
    title: "Snapmatic Virgo horoscope — door wording",
    status: "COMMUNITY_THEORY",
    location: "Snapmatic horoscope; candidate relation to Dalton Island",
    finding: "A community report says Virgo is the only zodiac horoscope that mentions taking a leap and opening new doors.",
    source: "https://www.reddit.com/r/GTAVIMystery/comments/1yfxwp1/big_entrance_potanciel_clue/",
    openQuestions: [
      "Capture the exact post text and publication/availability conditions.",
      "Compare its wording with all locked doors and Virgo-linked locations.",
      "Do not treat the wording as a key or confirmed unlock instruction."
    ]
  },
  {
    id: "dalton-mars-aries-theory",
    title: "Dalton Sculpture Park — Mars, Aries and Virgo relationship",
    status: "COMMUNITY_THEORY",
    location: "Dalton Island Sculpture Park and underground structures",
    finding: "Players connect Aries symbols, Mars references, a Demeter sculpture and the Virgo room; a Mars/moon/weather/time alignment has been proposed.",
    source: "https://gtavicodex.com/en/articles/gta-6-dalton-island-ferry-bronze-door",
    corroboration: "https://www.reddit.com/r/GTAVIMystery/comments/1yemyfw/horsemen-virgo-constellation/",
    openQuestions: [
      "Inventory all zodiac and planetary symbols with exact coordinates and orientations.",
      "Test any proposed clock time, moon phase and weather independently, one variable at a time.",
      "Separate mythological association from actual trigger evidence."
    ]
  },
  {
    id: "star-map-to-leonida",
    title: "Constellation projection / Leonida map overlay",
    status: "UNVERIFIED_HYPOTHESIS",
    location: "Dalton Island constellation room",
    finding: "Community members have overlaid the Virgo-like light pattern onto the Leonida map and proposed that points correspond to mystery locations.",
    source: "https://www.reddit.com/r/GTAVIMystery/comments/1yfs4wu/the_luminous_art_perfectly_match_on_the_map/",
    openQuestions: [
      "Calibrate the room's ceiling/floor geometry before projecting to map coordinates.",
      "Test alternative rotations, reflections and scale factors against a fixed landmark set.",
      "Require multiple independent point matches; do not cherry-pick a single overlap."
    ]
  }

 ,
  {
    id: "dalton-march-1982-sky-alignment",
    title: "Dalton Island — March 12, 1982 / 03:34 sky alignment theory",
    status: "UNVERIFIED_COMMUNITY_HYPOTHESIS",
    location: "Dalton Island constellation room; related ferry-ticket clue",
    finding: "A community video claims 15 of 16 ceiling lights match Virgo and that a real-sky reconstruction for Miami on March 12, 1982 at 03:34 places Mars and the Moon inside the floor ring. A reported ferry ticket carries a March 12, 03:34 AM validity time but no year.",
    source: "https://www.youtube.com/watch?v=k32sKPF3DYE",
    corroboration: "https://gtaplaybook.com/gta6/answers/secret-society/",
    openQuestions: [
      "Verify the ferry-ticket image and exact printed wording from unedited in-game footage.",
      "Check whether the ticket's 03:34 is a real-world clue, a local in-game time or unrelated expiration metadata.",
      "Reconstruct the 16 light coordinates independently and quantify the match against Virgo and alternative constellations.",
      "Compare Mars and Moon positions across candidate years and Leonida/Miami viewing coordinates.",
      "Test whether the 1982 date connects to the Dalton monument's 1982 plaque or is coincidence."
    ]
  }

]);