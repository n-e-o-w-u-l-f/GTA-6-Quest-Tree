import test from "node:test";
import assert from "node:assert/strict";
import {quests,buildGraphLayout,connectedIds,filteredQuests} from "../app.js";
import {dialogueEvidence,sourceCatalog,conditionTypes} from "../data/dialogue-index.js";

test("the expanded research dataset has unique IDs and five story chapters",()=>{
 const ids=quests.map(q=>q.id);
 assert.equal(new Set(ids).size,ids.length);
 assert.equal(quests.filter(q=>q.kind==="main").length,91);
 assert.equal(quests.length,232);
 assert.equal(quests.filter(q=>q.evidenceStatus).length,9);
 assert.ok(quests.filter(q=>q.evidenceStatus==="FILE_EVIDENCE").every(q=>q.links.some(l=>l.relation==="dialogue-evidence")));
 for(let c=1;c<=5;c++)assert.ok(quests.some(q=>q.chapter===c&&q.kind==="main"));
 assert.ok(quests.some(q=>q.kind==="side"&&q.missable));
});

test("graph layout positions every quest in a chapter lane",()=>{
 const {nodes,width,height}=buildGraphLayout(quests);
 const byId=new Map(nodes.map(n=>[n.id,n]));
 assert.equal(nodes.length,quests.length);
 assert.ok(width>0&&height>0);
 for(const q of quests){const n=byId.get(q.id);assert.ok(Number.isFinite(n.x)&&Number.isFinite(n.y));}
});

test("selecting a story mission focuses its chapter and side branches",()=>{
 const mission=quests.find(q=>q.kind==="main"&&q.chapter===2);
 const ids=connectedIds(quests,mission.id);
 assert.ok(ids.has(mission.id));
 assert.ok(quests.filter(q=>q.kind==="main"&&q.chapter===2).every(q=>ids.has(q.id)));
 assert.ok(quests.some(q=>q.kind==="side"&&q.chapter===2&&ids.has(q.id)));
});

test("side-quest focus follows its own questline rather than every branch",()=>{
 const side=quests.find(q=>q.kind==="side"&&q.group==="Billy");
 const ids=connectedIds(quests,side.id);
 assert.ok(ids.has(side.id));
 assert.ok(quests.filter(q=>q.kind==="side"&&q.group==="Billy").every(q=>ids.has(q.id)));
});

test("filters support mission type, chapter, and search",()=>{
 assert.ok(filteredQuests(quests,{filter:"main"}).every(q=>q.kind==="main"));
 assert.ok(filteredQuests(quests,{filter:"side"}).every(q=>q.kind==="side"));
 assert.ok(filteredQuests(quests,{chapter:"4"}).every(q=>q.chapter===4));
 assert.ok(filteredQuests(quests,{chapter:"any"}).every(q=>q.chapter===null));
 assert.ok(filteredQuests(quests,{query:"Yago"}).length>=1);
});

test("dialogue evidence records mission identity, trigger timing, and uncertainty separately",()=>{
 assert.ok(dialogueEvidence.length>=4);
 const finale=dialogueEvidence.find(x=>x.id==="bil-final-southwind-dialogue");
 assert.equal(finale.missionCode,"BIL_FINAL");
 assert.equal(finale.availability.trigger,"enter-mission-trigger-area");
 assert.equal(finale.availability.waitingTime.status,"not-specified");
 assert.equal(finale.branchImpact,"none-confirmed");
 assert.equal(finale.conditionGroups[0].operator,"all");
 const home=dialogueEvidence.find(x=>x.id==="bil-house-andy-objectives");
 assert.equal(home.missionCode,"BIL_HOUSE");
 assert.equal(home.availability.status,"mission-sequence");
 assert.equal(home.evidenceStatus,"FILE_EVIDENCE");
 const theory=dialogueEvidence.find(x=>x.id==="laser-room-celestial-theory");
 assert.equal(theory.evidenceStatus,"COMMUNITY_THEORY");
 assert.ok(theory.conditions.some(c=>c.type==="celestial"));
 assert.equal(theory.conditionGroups[0].operator,"all");
 assert.ok(conditionTypes.includes("inventory"));
 assert.ok(conditionTypes.includes("celestial"));
 assert.ok(sourceCatalog.some(x=>x.id==="leonidapedia-full-dialogue"));
 assert.ok(dialogueEvidence.some(x=>x.id==="donnie-gear-long-range-hypothesis"));
 assert.ok(dialogueEvidence.some(x=>x.id==="tallaloko-dalton-monument-sequence-hypothesis"));
});
