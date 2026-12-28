import test from "node:test";
import assert from "node:assert/strict";
import {quests,buildGraphLayout,connectedIds,filteredQuests} from "../app.js";

test("graph layout assigns every quest a stable coordinate and respects prerequisites",()=>{
 const {nodes,width,height}=buildGraphLayout(quests);
 const byId=new Map(nodes.map(n=>[n.id,n]));
 assert.equal(nodes.length,quests.length);
 assert.ok(width>0&&height>0);
 for(const n of quests)for(const parent of n.req)assert.ok(byId.get(n.id).x>byId.get(parent).x, n.id+" must be placed after "+parent);
});

test("selecting a quest returns its prerequisite chain and downstream branches",()=>{
 const ids=connectedIds(quests,"act2");
 for(const id of ["start","coffee","act2","vice","mud","billy1","yago1","checking","sunset"])assert.ok(ids.has(id),id+" should be connected");
 assert.ok(!ids.has("not-a-quest"));
});

test("filters separate story, side and open research entries",()=>{
 assert.ok(filteredQuests(quests,{filter:"main"}).every(n=>n.kind==="main"));
 assert.ok(filteredQuests(quests,{filter:"side"}).every(n=>n.kind==="side"));
 assert.ok(filteredQuests(quests,{filter:"unknown"}).every(n=>n.kind==="unknown"));
 assert.ok(filteredQuests(quests,{query:"Yago"}).length>=1);
});
