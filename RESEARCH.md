# GTA VI quest research ledger

Last checked: 2026-12-29

## Scope and counting methodology

The dataset separates the core story path from optional questlines, smaller side activities, hidden events, and walkthrough sub-sections. Do not treat every line in a video walkthrough as a separate mandatory story mission.

Current canonical story baseline: **91 story missions across five chapters**, following PC Gamer's chapter-by-chapter guide (updated 2026-12-01). The current site stores 91 main-path nodes. The five chapter counts in that guide are 22 / 11 / 26 / 25 / 7. The working index currently contains 132 additional optional / side-activity / secret-event entries, for 229 total selectable nodes (including six separately classified mission-evidence nodes, which are not optional quests). The 132 count is a catalog count, not a claim that all 132 are standalone missions.

There is a real source-count disagreement:
- PC Gamer reports 91 story missions and lists five chapters: https://www.pcgamer.com/games/grand-theft-auto/gta-6-mission-list/
- GTA Series Videos' 2026-12-27 walkthrough labels its video as 97 story missions and timestamps additional walkthrough segments, including split mission/preparation sections: https://www.youtube.com/watch?v=OlNeESSLbvs
- iGrandTheftAuto search indexing reports 96 story missions plus 22 required tasks (118 progression entries): https://www.igrandtheftauto.com/gta6/guides/story
- PowerPyx provides a broader index of main missions, optional tasks, Strangers & Freaks, hidden missions and secrets: https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/

The 91 / 96 / 97 counts are not reconciled yet. The first chapter's order also differs between guides (for example, Lab Fees and Just a Scratch appear in opposite order), so graph edges are explicitly labelled walkthrough-order rather than hard unlock requirements. The site therefore uses the PC Gamer 91-node list as its core story baseline, while keeping additional named steps and sub-missions visible as optional / grouped research entries where their classification differs. This is a working taxonomy, not an official Rockstar mission count.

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

## File-backed finding: Home Sweet Home escape routes (2026-12-29)

Sources:
- [LeonidaPedia mission extraction — Home Sweet Home](https://www.leonidapedia.wiki/missions/home-sweet-home)
- [LeonidaPedia decompiled BIL_HOUSE script summary](https://www.leonidapedia.wiki/code/programs/home-sweet-home)
- [GTA Culture walkthrough](https://gtaculture.com/missions/gta-6-home-sweet-home-mission)
- [GTA Bible walkthrough](https://www.gtabible.com/missions/home-sweet-home/)
- [Community reports](https://www.reddit.com/r/grandtheftauto/comments/1ymkk5o/real_data_the_most_missable_items_in_gta_6/)

**Confirmed mission context:** `Home Sweet Home` follows `Tourist Trap` and leads directly to `Discharge Time`. The extracted BIL_HOUSE script explicitly starts with the optional objective "(Optional) Return Andy's call". Its stage logic handles reaching Andy, entering her car, losing the wanted level, and an Andy-bails fallback. The script also records failure conditions for Andy dying or her car being destroyed. Guides identify Andy's Biker Jacket as a unique, missable reward.

**Separate escape routes documented by guides / players:**
- Andy's pickup: answer her call and reach her car; this is the route with the unique jacket.
- Independent escape: leave Key Lento without Andy, including car or on-foot routes.
- Water escape: players report taking Jason's boat and leaving by sea.

**Brian's Marina / aircraft:** Some guides describe a plane at Brian's Marina as an escape route, and the player specifically wants this path preserved. The current BIL_HOUSE script summary does not yet expose a plane-specific control-flow branch. It is therefore listed as a player-observation / guide lead, not code-confirmed. RPF inspection or a reproducible in-game save/checkpoint is required to settle whether this is a distinct route, a default route, or a guide conflation.

**Story consequence:** The documented Andy / solo routes converge on `Discharge Time`. Available guides report the unique jacket as the main route-specific reward; no different main-story ending or epilogue consequence is established. The route nodes are connected to `Home Sweet Home` in the graph and deliberately remain visible even though they are not known to alter the final ending.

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
