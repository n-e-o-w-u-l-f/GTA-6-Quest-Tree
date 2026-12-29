# GTA VI quest research ledger

Last checked: 2026-12-29

## Scope and counting methodology

The dataset separates the core story path from optional questlines, smaller side activities, hidden events, and walkthrough sub-sections. Do not treat every line in a video walkthrough as a separate mandatory story mission.

The current site baseline remains **91 story missions across five chapters**, following PC Gamer's chapter-by-chapter guide (updated 2026-12-01), with chapter counts 22 / 11 / 26 / 25 / 7. A newer game-file-derived index on LeonidaPedia identifies **92 main-story missions in the game's own order**, with chapter counts 18 / 15 / 24 / 25 / 10. This conflict is now a first-class reconciliation task; do not silently force one list onto the other. The 91-node site baseline is provisional until the 2.5 MB structured story export is independently parsed and mapped. The working index currently contains 132 additional optional / side-activity / secret-event entries, for 232 total selectable nodes (including nine separately classified mission-evidence / hypothesis nodes, which are not ordinary optional quests). The 132 count is a catalog count, not a claim that all 132 are standalone missions.

There is a real source-count disagreement:
- PC Gamer reports 91 story missions and lists five chapters: https://www.pcgamer.com/games/grand-theft-auto/gta-6-mission-list/
- GTA Series Videos' 2026-12-27 walkthrough labels its video as 97 story missions and timestamps additional walkthrough segments, including split mission/preparation sections: https://www.youtube.com/watch?v=OlNeESSLbvs
- iGrandTheftAuto search indexing reports 96 story missions plus 22 required tasks (118 progression entries): https://www.igrandtheftauto.com/gta6/guides/story
- PowerPyx provides a broader index of main missions, optional tasks, Strangers & Freaks, hidden missions and secrets: https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/

The 91 / 92 / 96 / 97 counts are not reconciled yet. LeonidaPedia's 92-mission list is based on game-file metadata from Xbox 1.0.2.1, and should be treated as the strongest available game-order reference pending our own RPF analysis. The first chapter's order also differs between guides (for example, Lab Fees and Just a Scratch appear in opposite order), so graph edges are explicitly labelled walkthrough-order rather than hard unlock requirements. The site therefore uses the PC Gamer 91-node list as its core story baseline, while keeping additional named steps and sub-missions visible as optional / grouped research entries where their classification differs. This is a working taxonomy, not an official Rockstar mission count.

## Confirmed guide-level behavior and warnings

- Mission availability can appear in a different order; PowerPyx notes phone messages from quest givers and suggests progressing other tasks or sleeping if a quest does not appear.
- Optional questlines can pause for in-game time or chapters; a gap between stages does not prove a questline is broken.
- PowerPyx says marked Strangers & Freaks questlines can generally be finished after the story unless specifically marked missable.
- Time-sensitive / chapter-exclusive items listed by PowerPyx include Get Shirley's Rum, Steal the Scooter, Race Against Yago, Pool Day, This is a Free Call From… (Lucia-only), and No Paws Clause.
- Kirk's Skunk Ape search includes night-only steps.
- PowerPyx states there is no mission replay; retain manual chapter saves if preserving alternate routes matters.
- PC Gamer warns that cash carried outside the BuckMe family savings is lost at the end of Chapter 1; spend remaining cash before Tourist Trap.
- PC Gamer notes that after Chapter 5 the save returns to the point before entering Abe's office, allowing alternate endings. The exact final branch conditions still require separate verification.

## Questline index currently represented

- Chapter 1: Shirley, Kenton, Cal, Kirk / Skunk Ape, home and Lucia errands, Donnie-related tasks.
- Chapter 2: Kyle, Alvan, Moses, Billy, Bret Vogel, Wyman (Ultimate Edition), plus smaller motel / activity tasks.
- Chapter 3: Yago, Andy / Cellerica, Yasmani, Randy, Tyrone, Dunk, Papa Audacity, heist preparation and other jobs.
- Chapter 4: Eddie Acosta, Pilot Pete, Shayna, Nate / VCIA preparation, Pool Day, dates and encounters.
- Chapter 5: Abe / endgame tasks and ending-related entries.
- Any chapter / secret: The Final Flush, Freddie's defense retest, By Invitation Only, Dodos Rising tasks, Scarlet Sun, and unmarked Easter-egg questlines.

## File-backed finding: BIL_FINAL escape-plan dialogue (2026-12-29)

Source: [LeonidaPedia — The End of the Road (part 2), mission code BIL_FINAL](https://www.leonidapedia.wiki/missions/the-end-of-the-road-bil-final). This page attributes the dialogue and objective list to extracted Xbox build 1.0.2.1 files, including `story000.rpf`; it identifies the mission as following Protective Custody in Chapter 5.

The extracted dialogue records two escape plans being discussed:
- **Southwind airfield / Dodo:** Jason says Brian used to send the Dodo to Southwind for repairs, notes that planes are usually there, and proposes taking one. Lucia answers, **“No. Think we're okay.”** The available text therefore documents a proposed and explicitly declined plan, not a confirmed playable branch.
- **Cal Hampton / boat:** Jason then says they will get to Cal, take the boat and disappear. The mission's objective list independently includes **Drive to Cal's house** and **Go to Fleming Key**. This is the plan supported by the mission objectives.

**Branch / ending impact: UNKNOWN.** The dialogue evidence does not establish a player-selectable decision, a distinct mission outcome, or a different epilogue. Do not label the Dodo plan as an alternate ending unless mission-script control flow or an in-game test proves it. Both dialogue findings are now represented as separate, parallel evidence nodes connected to the Chapter 5 finale in `data/quests.js`; they are visible for players even without a proven effect on the ending.

Related source: [Billionaire Finale script overview](https://www.leonidapedia.wiki/code/programs/billionaire-finale). The RPF archives are not yet available locally, so this is a secondary extraction of game files, not our own independent RPF parse.

## File-backed finding: Home Sweet Home and dialogue timing (2026-12-29)

Source: [LeonidaPedia — Home Sweet Home](https://www.leonidapedia.wiki/missions/home-sweet-home). The page identifies this as mission 17 of the game's own main-story order, after Tourist Trap and before Discharge Time. It starts when the player enters the Shoeless Keys mission trigger area.

The extracted objective sequence is:
1. Return home.
2. Grab Jason's stash.
3. Escape the house.
4. Escape the area.
5. Go to Andy.
6. Get in Andy's car.
7. Lose the cops.
8. Escape Key Lento.
9. Get Up.

The source explicitly records mission failure if Andy dies or her car is destroyed. It lists Andy's Biker Jacket among the mission award items. The overview reports 272 lines / 265 recordings and two cutscenes, while the technical block reports 308 subtitle slots / 333 recorded takes at `story000.rpf@0x3579A2010`. Preserve both counts as source-level discrepancies. A separate 205-line section is described as reactions, driving chatter and optional conversations. Those optional conversations must not be conflated with optional mission exits.

**Correction to earlier research wording:** The currently published objective data does not show an optional objective to return Andy's call, nor does it confirm an Andy-vs-Brian-vs-boat choice. The previously entered Andy rescue branch is now described as the scripted objective sequence. Solo, water/boat and Brian's Marina aircraft exits remain player/guide leads only until the RPF control flow or a reproducible in-game save confirms them.

## File-backed finding: The End of the Road dialogue timing (2026-12-29)

Source: [LeonidaPedia — The End of the Road (part 2)](https://www.leonidapedia.wiki/missions/the-end-of-the-road-bil-final). This is mission 92 of the main story in the source's game order, after Protective Custody. It starts when the player enters its trigger area at Tequesta Retreat, Vice-Dale County.

The source records Jason proposing Brian's Dodo at Southwind, Lucia declining, and Jason then stating that they will go to Cal and take his boat. The objective sequence proceeds through defending Jason, staying down, swimming, taking the elevator, driving to Cal's house and going to Fleming Key. This is not evidence of a selectable aircraft branch or alternate epilogue.

The mission page's summary gives 49 lines / 51 recordings, while its technical block gives 50 subtitle slots / 56 takes. The dialogue index preserves both figures rather than silently reconciling them. No waiting period, day-of-week condition or time-of-day requirement is documented; the known availability gate is story progression plus entering the mission trigger area.

## Dialogue, random-event and condition index

The site now maintains `data/dialogue-index.js`, a metadata-only index connecting source script codes to named missions, ambient conversations, street encounters and research hypotheses. The source page reports 134,711 dialogue lines, 119,500 playable lines, 13 languages, 92 story missions and multiple world-scene categories (including 149 street encounters, 48 character interactions, 34 ambient scenes and 9 ambient conversations). Each record can carry:
- mission/script code and source archive;
- line-slot / recording counts and speakers;
- mission predecessor, trigger type and known start location;
- waiting-time and time-of-day status, including explicit `unknown`;
- condition categories for story flags, NPC states, inventory/equipment, location, time, calendar date, weather and celestial state; explicit condition groups use ALL / ANY / UNKNOWN operators;
- branch impact and evidence class.

Initial records cover `BIL_HOUSE`, `BIL_FINAL`, the ambient scene `SCV_MTLCRP`, the street encounter `IE_QQADV`, and three long-range hypotheses: Laser Room / Cal's glasses, Donnie's revolver and aviators, and the Lake Tallaloko / Dalton Island monument sequence. The latter remains `COMMUNITY_THEORY`; it is not presented as a verified game mechanic.

The dialogue UI shows these records when a related quest is selected, exposes the original source record and provides direct links to the 2.5 MB mission metadata and 111 MB dialogue corpus. Unknown waiting periods remain unknown; the site must not invent a delay merely because a conversation may appear later.

## Source-data preservation policy

The source catalog records direct download links and reported sizes for LeonidaPedia's 2.5 MB story metadata export and 111 MB 13-language dialogue corpus. The Quest Tree repository stores our own normalized index, source references, identifiers, provenance and independently written summaries—not a public mirror of the full copyrighted dialogue corpus or extracted voice audio. This keeps the repository useful for research without republishing the game's full dialogue. The OpenVI-CE StringsDatabase is marked all-rights-reserved; link to it and credit it, but do not mirror its archive-name files.

## Open research leads

The following should remain unverified until tied to an in-game trigger, screenshot, quest log entry, or multiple reliable guide sources:
- Exact AND/OR unlock requirements between main story missions and heist preparation.
- Whether some walkthrough sub-sections are separate missions, required tasks, or merely objectives within a larger mission.
- Exact time windows and chapter cutoffs for each missable event.
- Character-specific availability and phone/SMS triggers.
- Reward, cash, item, cutscene and ending consequences for every optional branch.
- Player-observed leads from the ongoing investigation: Macizo cigars, Lucia's errands / house repairs, house literature, and balcony meditation. Keep these as investigation leads, not confirmed quest prerequisites.

## Data semantics

- A solid main-path edge is currently a walkthrough-order link, not proof of a hard unlock requirement.
- A side-quest edge is a questline or group-list link. chapter-context only means the activity is associated with that chapter.
- missable marks guide-reported missable / time-sensitive content; it is not a guarantee of the exact cutoff.
- pointOfNoReturn marks a major chapter or story transition that deserves a manual save / optional-content check. It is a caution flag, not a fully verified irreversible lockout for every possible activity.
- Every unresolved condition must remain visibly provisional. Never convert an inferred edge into a mandatory prerequisite without evidence.
