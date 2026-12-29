import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {quests,buildGraphLayout,connectedIds,filteredQuests,mapUrlForQuest,requestedQuestId} from "../app.js";

test("the expanded research dataset has unique IDs and five story chapters",()=>{
 const ids=quests.map(q=>q.id);
 assert.equal(new Set(ids).size,ids.length);
 assert.equal(quests.filter(q=>q.kind==="main").length,91);
 assert.equal(quests.length,223);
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

test("English YouTube walkthroughs reference valid IDs and known quests",()=>{
 const withVideo=quests.filter(q=>q.video);
 assert.ok(withVideo.length>=10);
 for(const q of withVideo){
  assert.match(q.video.id,/^[A-Za-z0-9_-]{11}$/);
  assert.equal(q.video.provider,"youtube");
  assert.equal(q.video.language,"en");
  assert.ok(Number.isInteger(q.video.startSeconds)&&q.video.startSeconds>=0);
 }
});

test("verified quest positions preserve game coordinates and source provenance",()=>{
 const mapped=quests.filter(q=>q.mapPositions?.length);
 assert.ok(mapped.length>=8);
 for(const q of mapped)for(const p of q.mapPositions){
  assert.ok(Number.isInteger(p.gameX)&&Number.isInteger(p.gameY));
  assert.ok(Number.isFinite(p.lng)&&Number.isFinite(p.lat));
  assert.equal(p.confidence,"verified");
  assert.match(p.sourceUrl,/^https:\/\/leonidapedia\.wiki\/missions\//);
 }
});

test("Mapbox media index stays aligned with canonical quest IDs and map positions",()=>{
 const media=JSON.parse(readFileSync(new URL("../data/quest-media.json",import.meta.url),"utf8"));
 const byId=new Map(quests.map(q=>[q.id,q]));
 assert.ok(media.length>=10);
 for(const item of media){
  const q=byId.get(item.id);
  assert.ok(q,"unknown quest ID in Mapbox media index: "+item.id);
  assert.equal(item.video?.id,q.video?.id);
  assert.deepEqual(item.mapPositions||[],q.mapPositions||[]);
 }
});

test("quest map links preserve the stable quest ID and reject unknown IDs",()=>{
 const id=quests[0].id;
 const url=new URL(mapUrlForQuest(id));
 assert.equal(url.searchParams.get("quest"),id);
 assert.equal(requestedQuestId(url.search,quests),id);
 assert.equal(requestedQuestId("?quest=not-a-real-quest",quests),null);
});
