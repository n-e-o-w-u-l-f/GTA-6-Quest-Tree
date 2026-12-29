// Research index only: no verbatim dialogue corpus is stored here.
// Dialogue text remains at its source; this file records IDs, mission mapping,
// trigger metadata, conditions, and evidence status for the quest UI.
export const conditionTypes = [
 "story-flag","mission-complete","mission-objective","character","npc-state","dialogue-flag",
 "inventory","equipment","location","time-of-day","calendar-date",
 "weather","celestial","player-action","world-state","unknown"
];

export const sourceCatalog = [
 {id:"leonidapedia-story-data",title:"Story: missions, chapters, characters and objectives",format:"JSONL + CSV ZIP",reportedSize:"2.5 MB",url:"https://leonidapedia.wiki/media/downloads/data/story-3939d3ea81.zip",landingPage:"https://leonidapedia.wiki/missions/",content:"Mission/chapter/character/objective metadata; use as an external source, not a verbatim copy.",build:"Xbox 1.0.2.1",reportedMainStoryMissions:92,chapterMissionCounts:[18,15,24,25,10]},
 {id:"leonidapedia-full-dialogue",title:"Whole dialogue script in 13 languages, with speakers",format:"JSONL + CSV ZIP",reportedSize:"111 MB",url:"https://www.leonidapedia.wiki/media/downloads/data/dialogue-script-edd15b538e.zip",landingPage:"https://leonidapedia.wiki/missions/",content:"Full game dialogue corpus. The Quest Tree stores a searchable metadata/index layer and source links, not a public mirror of the copyrighted dialogue text.",build:"Xbox 1.0.2.1",languages:13,reportedDialogueLines:134711,reportedPlayableLines:119500,reportedSections:[["Main story",92],["Side stories",42],["Strangers and freaks",16],["Contact missions",13],["Contact tips",20],["Hangouts",5],["Partner hangouts",5],["Front businesses",6],["Gang compounds",28],["Racing",9],["Race commentary",18],["Side activities",2],["Activities",1],["Tutorials",4],["Secrets",11],["Puzzles",11],["Collectibles",14],["Discoverables",26],["Performances",2],["Street encounters",149],["Character interactions",48],["Safehouse chatter",8],["Ambient conversations",9],["Ambient scenes",34],["World scenes",1],["Vehicle lines",2],["Aftermath",4],["Main story extra scenes",5],["Fallback lines",1],["Other scenes",5]]},
 {id:"openvi-strings",title:"OpenVI-CE GTA6 StringsDatabase",format:"TXT + HASHES",url:"https://github.com/OpenVI-CE-Team/GTA6-StringsDatabase",content:"Third-party archive-name database. Respect its all-rights-reserved notice; do not mirror its files. Store references and independently verified identifiers only."},
 {id:"runtime-hashes",title:"GTA VI runtime hashes",format:"TSV",url:"https://github.com/shyncf-source/gta6-runtime-hashes",content:"Hash-indexed text labels, NPC scenarios, places, POIs, items, vehicles and related catalogs.",build:"Xbox 1.0.2.1"},
 {id:"gta6-decompile",title:"GTA VI matching decompilation",format:"C source",url:"https://github.com/q8j-dev/gta-6-decompile",content:"Decompiled Xbox executable functions; useful for control-flow and trigger research, subject to repository terms."}
];

export const dialogueEvidence = [
 {
  id:"bil-house-andy-objectives",kind:"mission-dialogue-and-objectives",
  title:"Home Sweet Home — Andy rescue and mission sequence",
  missionName:"Home Sweet Home",missionCode:"BIL_HOUSE",chapter:1,
  relatedQuestNames:["Home Sweet Home","Discharge Time"],
  sourceUrl:"https://www.leonidapedia.wiki/missions/home-sweet-home",
  sourceArchive:"story000.rpf",sourceBuild:"Xbox 1.0.2.1",
  lineCount:272,recordingCount:265,subtitleSlots:308,technicalRecordedTakes:333,subtitleTableOffset:"0x3579A2010",cutsceneCount:2,
  speakers:["Lucia Caminos","Burim","Andy","Mandy","Bert","Cal Hampton"],
  evidenceStatus:"FILE_EVIDENCE",
  availability:{status:"mission-sequence",afterMission:"Tourist Trap",startLocation:"Shoeless Keys, Mariana County",trigger:"enter-mission-trigger-area",waitingTime:{status:"not-specified"},timeOfDay:{status:"not-specified"}},
  conditions:[
   {type:"mission-complete",status:"file-confirmed",value:"Tourist Trap"},
   {type:"location",status:"file-confirmed",value:"Shoeless Keys mission trigger"},
   {type:"mission-objective",status:"file-confirmed",value:"The extracted objective sequence includes Return home, Grab Jason's stash, Escape the house, Escape the area, Go to Andy, Get in Andy's car, Lose the cops, Escape Key Lento and Get Up."}
  ],
  conditionGroups:[{operator:"all",conditions:["mission-complete:Tourist Trap","location:Shoeless Keys mission trigger"]}],
  summary:"The extracted objective sequence explicitly sends Lucia to Andy, requires entering Andy's car, and records mission-failure conditions if Andy dies or her car is destroyed. The mission page lists Andy's Biker Jacket among the award items. This evidence does not establish a selectable Andy-versus-Brian-versus-boat branch. The page separately reports 205 lines of reactions, driving chatter and optional conversations; those are not equivalent to optional escape missions.",
  branchImpact:"route-not-established",
  caveat:"Earlier graph wording that called Andy's pickup an optional rescue branch was too strong. The published objective sequence currently supports Andy as the scripted mission route. Alternative escape claims remain unverified pending RPF control-flow inspection."
 },
 {
  id:"bil-final-southwind-dialogue",kind:"mission-dialogue",
  title:"The End of the Road — Jason proposes the Southwind Dodo",
  missionName:"The End of the Road",missionCode:"BIL_FINAL",chapter:5,
  relatedQuestNames:["The End of the Road","Protective Custody"],
  sourceUrl:"https://www.leonidapedia.wiki/missions/the-end-of-the-road-bil-final",
  sourceArchive:"story000.rpf",sourceBuild:"Xbox 1.0.2.1",
  lineCount:49,recordingCount:51,subtitleSlots:50,technicalRecordedTakes:56,subtitleTableOffset:"0x357998010",
  speakers:["Jason Duval","Lucia Caminos"],
  evidenceStatus:"FILE_EVIDENCE",
  availability:{status:"mission-sequence",afterMission:"Protective Custody",startLocation:"Tequesta Retreat, Vice-Dale County",trigger:"enter-mission-trigger-area",waitingTime:{status:"not-specified"},timeOfDay:{status:"not-specified"}},
  conditions:[
   {type:"mission-complete",status:"file-confirmed",value:"Protective Custody"},
   {type:"location",status:"file-confirmed",value:"Tequesta Retreat mission trigger"},
   {type:"dialogue-flag",status:"unknown",value:"No separate unlock flag or deliberate waiting period is documented by the mission page."}
  ],
  conditionGroups:[{operator:"all",conditions:["mission-complete:Protective Custody","location:Tequesta Retreat mission trigger"]}],
  summary:"Jason mentions Brian's Dodo and Southwind as a possible escape. Lucia declines; Jason then states they will go to Cal and use his boat. The mission's objectives continue with driving to Cal's house and going to Fleming Key. This is a dialogue proposal, not evidence of a selectable aircraft route.",
  branchImpact:"none-confirmed",
  caveat:"The source page's overview says 49 lines / 51 recordings, while its technical block reports 50 subtitle slots / 56 takes. Keep both source figures rather than silently reconciling them."
 },
 {
  id:"bil-final-cal-boat-dialogue",kind:"mission-dialogue-and-objectives",
  title:"The End of the Road — Cal's boat is the selected plan",
  missionName:"The End of the Road",missionCode:"BIL_FINAL",chapter:5,
  relatedQuestNames:["The End of the Road","Protective Custody"],
  sourceUrl:"https://www.leonidapedia.wiki/missions/the-end-of-the-road-bil-final",
  sourceArchive:"story000.rpf",sourceBuild:"Xbox 1.0.2.1",
  evidenceStatus:"FILE_EVIDENCE",
  availability:{status:"mission-sequence",afterMission:"Protective Custody",startLocation:"Tequesta Retreat, Vice-Dale County",trigger:"enter-mission-trigger-area",waitingTime:{status:"not-specified"},timeOfDay:{status:"not-specified"}},
  conditions:[
   {type:"mission-complete",status:"file-confirmed",value:"Protective Custody"},
   {type:"mission-objective",status:"file-confirmed",value:"Drive to Cal's house, then go to Fleming Key."}
  ],
  conditionGroups:[{operator:"all",conditions:["mission-complete:Protective Custody","mission-objective:Drive to Cal's house","mission-objective:Go to Fleming Key"]}],
  summary:"The boat plan is supported by both the dialogue and the mission objective list. It is the documented mission route; no alternate epilogue outcome is established by this source.",
  branchImpact:"mission-route-confirmed"
 },
 {
  id:"scv-mtlcrp-ambient-dialogue",kind:"ambient-conversation",
  title:"Ambient conversation — Zach and Vicki",
  missionName:"Ambient conversation: Zach and Vicki",missionCode:"SCV_MTLCRP",
  relatedQuestNames:[],
  sourceUrl:"https://www.leonidapedia.wiki/missions/scenes-scv-mtlcrp",
  sourceArchive:"story000.rpf",sourceBuild:"Xbox 1.0.2.1",
  lineCount:98,recordingCount:98,speakers:["Zach","Vicki"],
  evidenceStatus:"FILE_EVIDENCE",
  availability:{status:"unknown",trigger:"shared-scene-script",waitingTime:{status:"unknown"},timeOfDay:{status:"unknown"},location:{status:"unknown"}},
  conditions:[{type:"npc-state",status:"unknown",value:"Exact spawn, proximity, chapter and time gates require script inspection."}],
  conditionGroups:[{operator:"unknown",conditions:["npc-state:unknown","location:unknown","time-of-day:unknown"]}],
  summary:"A shared scene script contains an ambient conversation. It is indexed separately from a named mission; no exact spawn conditions are published on the source page.",
  branchImpact:"unknown"
 },
 {
  id:"ie-qqadv-street-encounter",kind:"street-encounter",
  title:"Street encounter — You got two minutes?",
  missionName:"Street encounter: You got two minutes?",missionCode:"IE_QQADV",
  relatedQuestNames:[],
  sourceUrl:"https://www.leonidapedia.wiki/missions/scenes-ie-qqadv",
  sourceArchive:"story000.rpf",sourceBuild:"Xbox 1.0.2.1",
  lineCount:132,recordingCount:140,
  evidenceStatus:"FILE_EVIDENCE",
  availability:{status:"unknown",trigger:"street-encounter-scene",waitingTime:{status:"unknown"},timeOfDay:{status:"unknown"},location:{status:"unknown"}},
  conditions:[{type:"world-state",status:"unknown",value:"Exact encounter spawn conditions are not documented on the source page."}],
  conditionGroups:[{operator:"unknown",conditions:["world-state:unknown","location:unknown","time-of-day:unknown"]}],
  summary:"A separately indexed street encounter with its own script and dialogue. Exact spawn rules still need code-level analysis.",
  branchImpact:"unknown"
 },
 {
  id:"home-sweet-home-aircraft-route-lead",kind:"reported-route",
  title:"Home Sweet Home — Brian's Marina aircraft escape (unverified lead)",
  missionName:"Home Sweet Home",missionCode:"BIL_HOUSE",chapter:1,
  relatedQuestNames:["Home Sweet Home","Discharge Time"],
  sourceUrl:"https://www.leonidapedia.wiki/code/programs/home-sweet-home",
  sourceArchive:"story000.rpf",sourceBuild:"Xbox 1.0.2.1",
  evidenceStatus:"PLAYER_OBSERVATION",
  availability:{status:"unknown",trigger:"reported-aircraft-escape",waitingTime:{status:"unknown"},timeOfDay:{status:"unknown"}},
  conditions:[{type:"location",status:"reported",value:"Brian's Marina"},{type:"npc-state",status:"unknown",value:"Brian / aircraft availability"}],
  conditionGroups:[{operator:"unknown",conditions:["location:Brian's Marina","npc-state:aircraft availability"]}],
  summary:"The route was reported by the player and in a guide, but the currently published Home Sweet Home objective list instead sends Lucia to Andy. Keep this lead visible, clearly marked unverified, until the RPF script or a reproducible save confirms it.",
  branchImpact:"unknown"
 },
 {
  id:"laser-room-celestial-theory",kind:"hidden-event-hypothesis",
  title:"Laser Room / Cititen of Sera — celestial alignment hypothesis",
  missionName:"Unassigned hidden-event investigation",relatedQuestNames:["Cal's glasses + Laser Room / Cititen of Sera celestial alignment"],
  sourceUrl:"https://www.leonidapedia.wiki/missions/",
  evidenceStatus:"COMMUNITY_THEORY",
  availability:{status:"hypothesis",trigger:"unknown",waitingTime:{status:"unknown"},timeOfDay:{status:"hypothesis"},calendarDate:{status:"hypothesis"}},
  conditions:[
   {type:"inventory",status:"hypothesis",value:"Cal's glasses acquired and equipped"},
   {type:"celestial",status:"hypothesis",value:"The Laser Room constellation / sky alignment is correct"},
   {type:"calendar-date",status:"unknown",value:"Possible date or multi-day waiting window"},
   {type:"location",status:"hypothesis",value:"A matching monument / symbol location"}
  ],
  conditionGroups:[{operator:"all",conditions:["inventory:Cal's glasses equipped","celestial:Laser Room alignment","calendar-date:possible date window","location:matching monument"]}],
  summary:"A structured research hypothesis only. No causal link, required waiting period, constellation, inventory gate or secret outcome is confirmed by the cited source. Preserve it as a testable chain rather than a walkthrough instruction.",
  branchImpact:"unknown"
 },
 {
  id:"donnie-gear-long-range-hypothesis",kind:"hidden-event-hypothesis",
  title:"Donnie's revolver and aviators — long-range prerequisite hypothesis",
  missionName:"Unassigned hidden-event investigation",
  relatedQuestNames:["Donnie's revolver and aviators as possible long-range ending prerequisites"],
  evidenceStatus:"COMMUNITY_THEORY",
  availability:{status:"hypothesis",trigger:"unknown",waitingTime:{status:"unknown"},timeOfDay:{status:"unknown"}},
  conditions:[
   {type:"inventory",status:"hypothesis",value:"Donnie's unique revolver acquired and retained"},
   {type:"inventory",status:"hypothesis",value:"Donnie's aviators acquired and retained"},
   {type:"equipment",status:"unknown",value:"Whether either item must be equipped is unknown"},
   {type:"story-flag",status:"unknown",value:"Possible late-game or epilogue flag"}
  ],
  conditionGroups:[{operator:"all",conditions:["inventory:Donnie's revolver retained","inventory:Donnie's aviators retained","story-flag:unknown late-game gate"]}],
  summary:"Player hypothesis that seemingly unrelated missable gear could be a long-range prerequisite for a hidden or optional ending. No dependency is confirmed. Track acquisition, possession, equipment state and later callbacks independently.",
  branchImpact:"unknown",
  sourceNote:"Player-supplied research hypothesis; not an extracted game-file finding."
 },
 {
  id:"tallaloko-dalton-monument-sequence-hypothesis",kind:"hidden-event-hypothesis",
  title:"Lake Tallaloko / Dalton Island — monument and symbol sequence hypothesis",
  missionName:"Unassigned hidden-event investigation",
  relatedQuestNames:["Lake Tallaloko + Dalton Island + monument / symbol visit sequence"],
  evidenceStatus:"COMMUNITY_THEORY",
  availability:{status:"hypothesis",trigger:"unknown",waitingTime:{status:"unknown"},timeOfDay:{status:"unknown"},calendarDate:{status:"unknown"}},
  conditions:[
   {type:"location",status:"hypothesis",value:"Visit Lake Tallaloko and Dalton Island sites"},
   {type:"location",status:"hypothesis",value:"Inspect related monuments and symbols"},
   {type:"player-action",status:"unknown",value:"Possible visit order or interaction sequence"},
   {type:"celestial",status:"unknown",value:"Possible sky / constellation alignment"}
  ],
  conditionGroups:[{operator:"all",conditions:["location:Lake Tallaloko","location:Dalton Island","player-action:monument sequence","celestial:unknown"]}],
  summary:"A location-linked puzzle hypothesis. The graph records the candidate places and possible order-sensitive interactions without claiming that the sites are causally connected or that a celestial condition exists.",
  branchImpact:"unknown",
  sourceNote:"Player-supplied research hypothesis; requires coordinate, script and in-game validation."
 }

 ,
 {
  id:"rita-tuesday-graveyard-lead",kind:"npc-schedule-dialogue",
  title:"Rita — Tuesday-night cemetery statement",
  missionName:"Rita fortune teller — Tuesday cemetery lead",
  relatedQuestNames:["Rita the Psychic","Grayson cemetery / Celerica mystery"],
  sourceUrl:"https://www.reddit.com/r/GTA/comments/1ykdbom/manifesting_in_the_graveyard/",
  evidenceStatus:"PLAYER_OBSERVATION",
  availability:{status:"reported-weekday-window",npc:"Rita",location:"Grayson cemetery",timeOfDay:"night",weekday:"Tuesday",waitingTime:{status:"unknown"}},
  conditions:[
   {type:"npc-state",status:"reported",value:"Rita delivers a reactive line about manifesting in the graveyard on Tuesday night."},
   {type:"calendar-date",status:"reported",value:"Tuesday night — candidate weekly event window; exact in-game weekday cycle is not independently verified."},
   {type:"location",status:"reported",value:"Grayson cemetery; possible reference to Terrence and the Celerica / manifestick lead."},
   {type:"time-of-day",status:"reported",value:"Night; exact hour window not established."}
  ],
  conditionGroups:[{operator:"all",conditions:["weekday:Tuesday (reported)","time-of-day:night","location:Grayson cemetery"]}],
  summary:"Community-reported reactive dialogue from Rita points to a Tuesday-night cemetery event. Test Tuesday night against other weekdays in the same save, record exact clock time and character, and separately test the Celerica/manifestick interpretation. This is not a confirmed event trigger.",
  branchImpact:"unknown"
 },
 {
  id:"dalton-virgo-room-investigation",kind:"celestial-mystery",
  title:"Dalton Island — Virgo constellation room and locked-door lead",
  missionName:"Dalton Island constellation room investigation",
  relatedQuestNames:["Dalton Island / Virgo / Big Entrance mystery"],
  sourceUrl:"https://www.reddit.com/r/GTAVIMystery/comments/1yd7eps/removed/",
  evidenceStatus:"COMMUNITY_OBSERVATION",
  availability:{status:"exploration",location:"Dalton Island underground constellation room",timeOfDay:"unknown",weekday:"unknown",calendarDate:"unknown"},
  conditions:[
   {type:"location",status:"reported",value:"Dalton Island underground light room; ceiling star-pattern and orange floor circle."},
   {type:"celestial",status:"reported",value:"Community identifies the ceiling pattern as Virgo, with disputed extra points."},
   {type:"world-state",status:"reported",value:"Light sequence reportedly dims to two points and later returns."},
   {type:"calendar-date",status:"unknown",value:"No verified date, weekday, season or lunar trigger."},
   {type:"player-action",status:"unknown",value:"Potential player-position, timing, light-sequence or item interaction remains unconfirmed."}
  ],
  conditionGroups:[{operator:"unknown",conditions:["location:Dalton Island","celestial:Virgo-like pattern","world-state:light sequence","calendar-date:unknown","player-action:unknown"]}],
  summary:"The room, its star-like ceiling lights and floor activation are reported observations. A Virgo identification and connection to the Snapmatic horoscope or locked door remain hypotheses. Record exact light order and timing before testing one variable at a time.",
  branchImpact:"unknown"
 },
 {
  id:"tenebrae-lux-october-calendar",kind:"minigame-calendar-puzzle",
  title:"Tenebrae Lux — six-date bunker calendar",
  missionName:"Tenebrae Lux calendar and phone puzzle",
  relatedQuestNames:["Tenebrae Lux","JoySystem bunker phone puzzle"],
  sourceUrl:"https://gta.guide/gta-6/guides/tenebrae-lux-phone-puzzle",
  evidenceStatus:"GUIDE_DOCUMENTED_IN_GAME_PUZZLE",
  availability:{status:"minigame",location:"Jason's house JoySystem console; bunker room",calendarDates:["October 11","October 14","October 20","October 23","October 27","October 30"]},
  conditions:[
   {type:"calendar-date",status:"documented",value:"Six puzzle dates: October 11, 14, 20, 23, 27 and 30."},
   {type:"player-action",status:"documented",value:"Record the room anomaly for each date and order the six digits by calendar date, not discovery order."},
   {type:"world-state",status:"documented",value:"One room object differs per date; anomaly selection may vary by save."}
  ],
  conditionGroups:[{operator:"all",conditions:["calendar-date:October 11, 14, 20, 23, 27, 30","player-action:record anomaly per date","player-action:sort digits chronologically"]}],
  summary:"The wall calendar belongs to the Tenebrae Lux minigame's internal puzzle. It is not evidence of the main open world's current date or weekday.",
  branchImpact:"minigame-only"
 }


 ,
 {
  id:"ghost-ship-night-season-gate",kind:"time-weather-hidden-event",
  title:"St. Lucia Lighthouse — ghost ship night and season gate",
  missionName:"St. Lucia Lighthouse ghosts and the ghost ship",
  relatedQuestNames:["Ghost ship","St. Lucia Lighthouse ghosts and the ghost ship"],
  sourceUrl:"https://www.leonidapedia.wiki/systems/conditions?kind=time",
  evidenceStatus:"EXTRACTED_CODE_REPORT",
  availability:{status:"script-condition",location:"St. Lucia Lighthouse",timeOfDay:{start:"20:00",end:"05:00"},season:"storm profile selected by current season"},
  conditions:[
   {type:"time-of-day",status:"extracted-code-report",value:"The script reportedly runs between 20:00 and 05:00."},
   {type:"weather",status:"extracted-code-report",value:"If a thunderstorm is not active, the script triggers one."},
   {type:"celestial",status:"unknown",value:"No verified lunar or constellation condition is listed."},
   {type:"world-state",status:"extracted-code-report",value:"Storm type is selected using the current season; lightning and a seen-story flag follow."}
  ],
  conditionGroups:[{operator:"all",conditions:["time-of-day:20:00–05:00","weather:thunderstorm absent or event-controlled","season:storm variant selected"]}],
  summary:"An externally reported extracted script combines a strict night window with season-dependent storm selection. This is a useful controlled test for the seasonal clock; the exact code should still be independently inspected before classifying it as our own CODE_CONFIRMED result.",
  branchImpact:"hidden-event-time-weather-gate"
 },
 {
  id:"jose-bermudez-russo-time-rain-gate",kind:"time-weather-dialogue",
  title:"José Bermúdez — post-Russo bar conversation expires",
  missionName:"After the Russo bunkers — José Bermúdez bar scene",
  relatedQuestNames:["After the Russo bunkers","José Bermúdez"],
  sourceUrl:"https://www.leonidapedia.wiki/systems/conditions?kind=time",
  evidenceStatus:"EXTRACTED_CODE_REPORT",
  availability:{status:"limited-window",location:"José Bermúdez's bar",timeOfDay:{end:"23:00"},weather:"dry / rain below threshold"},
  conditions:[
   {type:"time-of-day",status:"extracted-code-report",value:"José leaves from 23:00 onward."},
   {type:"weather",status:"extracted-code-report",value:"The scene also ends when rain intensity passes the reported threshold."}
  ],
  conditionGroups:[{operator:"any",conditions:["time-of-day:23:00 or later","weather:rain threshold exceeded"]}],
  summary:"A reported script-level time/weather gate can end an optional conversation. Record this as an expiring dialogue opportunity, not a simple opening-hours rule.",
  branchImpact:"dialogue-window"
 },
 {
  id:"vicki-public-show-same-day-window",kind:"same-day-performance",
  title:"Vicki — Delights Cabaret public show",
  missionName:"Vicki public performance at Delights Cabaret",
  relatedQuestNames:["Girls' Trip","Delights Cabaret","Vicki"],
  sourceUrl:"https://games.gg/grand-theft-auto-vi/guides/nude-scenes-gta-6/",
  evidenceStatus:"GUIDE_DOCUMENTED",
  availability:{status:"same-day-window",afterMission:"Girls' Trip",location:"Delights Cabaret, Port Gellhorn",timeOfDay:{start:"15:00",end:"18:00"},deadline:"same in-game day"},
  conditions:[
   {type:"mission-complete",status:"guide-documented",value:"Girls' Trip completed on the current in-game day."},
   {type:"time-of-day",status:"guide-documented",value:"Visit between 15:00 and 18:00."},
   {type:"calendar-date",status:"guide-documented",value:"The opportunity is limited to the same in-game day as Girls' Trip."}
  ],
  conditionGroups:[{operator:"all",conditions:["mission-complete:Girls' Trip today","time-of-day:15:00–18:00","calendar-date:same in-game day"]}],
  summary:"A concrete example of a same-day performance window. It is a useful test case for the map's hourglass/deadline classification and for distinguishing same-day deadlines from recurring time-of-day schedules.",
  branchImpact:"same-day-deadline"
 }


 ,
 {
  id:"andy-time-weather-greeting-windows",kind:"npc-dialogue-schedule",
  title:"Andy — time- and weather-dependent greetings",
  missionName:"If the Clothes Fit",
  relatedQuestNames:["If the Clothes Fit","Andy"],
  sourceUrl:"https://www.leonidapedia.wiki/systems/conditions?kind=time",
  evidenceStatus:"EXTRACTED_CODE_REPORT",
  availability:{status:"reactive-dialogue-windows",npc:"Andy",location:"Andy scene trigger",timeWindows:[{start:"21:00",end:"04:00"},{start:"04:00",end:"09:00"}],weather:"rain check has priority"},
  conditions:[
   {type:"weather",status:"extracted-code-report",value:"Rain dialogue is checked before the time-specific greeting."},
   {type:"time-of-day",status:"extracted-code-report",value:"Late greeting window 21:00–04:00."},
   {type:"time-of-day",status:"extracted-code-report",value:"Early greeting window 04:00–09:00."}
  ],
  conditionGroups:[{operator:"priority",conditions:["weather:rain line overrides","time-of-day:21:00–04:00","time-of-day:04:00–09:00"]}],
  summary:"A script-level example of NPC dialogue changing by clock time, with weather taking precedence. Useful to test that the world clock affects NPC interaction even where no weekly calendar is shown.",
  branchImpact:"npc-dialogue-variant"
 },
 {
  id:"phone-message-clock-windows",kind:"phone-notification-schedule",
  title:"Phone messages and calls — hour-window delivery",
  missionName:"Time-gated phone messages and calls",
  relatedQuestNames:[],
  sourceUrl:"https://www.leonidapedia.wiki/systems/conditions?kind=time",
  evidenceStatus:"EXTRACTED_CODE_REPORT",
  availability:{status:"clock-window-queue",timeWindows:["03:00–06:00","06:00–20:00","07:00–23:00","23:00–03:00","23:00–07:00"]},
  conditions:[
   {type:"time-of-day",status:"extracted-code-report",value:"The story/phone flow graph contains multiple message and call delivery windows."},
   {type:"world-state",status:"unknown",value:"The exact message IDs, character, chapter and prerequisite flags must be matched to the flow graph."}
  ],
  conditionGroups:[{operator:"unknown",conditions:["time-of-day:message-specific delivery window","world-state:message prerequisite flags"]}],
  summary:"A queued message may be waiting for its permitted clock window rather than being missing. Capture sender, character, chapter and time before advancing the clock.",
  branchImpact:"phone-notification-window"
 }

];