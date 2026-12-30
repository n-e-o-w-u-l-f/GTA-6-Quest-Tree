import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const html=readFileSync(new URL("../quest-tree.html",import.meta.url),"utf8");
const gallery=readFileSync(new URL("../quest-gallery.js",import.meta.url),"utf8");
const walkthrough=readFileSync(new URL("../walkthrough.js",import.meta.url),"utf8");

test("quest tree is a cinematic screenshot gallery, not a fantasy family tree",()=>{
 assert.match(html,/id="quest-gallery"/);
 assert.doesNotMatch(html,/id="graph"/);
 assert.doesNotMatch(html,/city-art/);
 assert.match(html,/GTA 6 QUEST INTELLIGENCE/);
 assert.match(html,/Quest Intelligence/);
 assert.match(html,/Mission Guide/);
 assert.match(html,/color-scheme:\s*dark/);
 assert.doesNotMatch(html,/STORY FAMILY TREE|MAGIC|FANTASY|RUNE|CARD FRAME/i);
 assert.match(html,/aspect-ratio:\s*16\s*\/\s*9/);
 assert.doesNotMatch(html,/\.tree-lane:before|\.quest-card:before/);
});

test("quest cards show only supplied cutscene images and clearly mark missing footage",()=>{
 assert.match(gallery,/q\.cutsceneImage/);
 assert.match(gallery,/CUTSCENE-SCREENSHOT FEHLT/);
 assert.doesNotMatch(gallery,/make\("b","",q\.kind==="main"\?"STORY"/);
 assert.match(gallery,/Einzelaufgaben noch nicht aus den Missionszielen importiert/);
});

test("every quest objective and card action links to the matching walkthrough mission",()=>{
 assert.match(gallery,/walkthrough\.html\?mission=/);
 assert.match(gallery,/link\.textContent=task/);
 assert.match(walkthrough,/requestedMission/);
 assert.ok(walkthrough.includes('li.id="walk-"+mission.id'));
});

test("all three views share the product navigation labels",async()=>{
 const map=readFileSync(new URL("../map.html",import.meta.url),"utf8");
 const quest=readFileSync(new URL("../quest-tree.html",import.meta.url),"utf8");
 const guide=readFileSync(new URL("../walkthrough.html",import.meta.url),"utf8");
 for(const html of [map,quest,guide]){
  assert.match(html,/>Map<|>Map<\/a>/);
  assert.match(html,/Quest Intelligence/);
  assert.match(html,/Mission Guide/);
  assert.match(html,/GTA 6 Quest Intelligence/i);
 }
});
