import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const html=readFileSync(new URL("../quest-tree.html",import.meta.url),"utf8");
const gallery=readFileSync(new URL("../quest-gallery.js",import.meta.url),"utf8");
const walkthrough=readFileSync(new URL("../walkthrough.js",import.meta.url),"utf8");

test("quest tree is a mission gallery, not the old neon graph or city illustration",()=>{
 assert.match(html,/id="quest-gallery"/);
 assert.doesNotMatch(html,/id="graph"/);
 assert.doesNotMatch(html,/city-art/);
 assert.match(html,/Quest Tree Gallery/);
});

test("quest cards prefer cutscene media and do not invent missing objectives",()=>{
 assert.match(gallery,/q\.cutsceneImage/);
 assert.match(gallery,/Einzelaufgaben noch nicht aus den Missionszielen importiert/);
});

test("every quest objective and card action links to the matching walkthrough mission",()=>{
 assert.match(gallery,/walkthrough\.html\?mission=/);
 assert.match(gallery,/link\.textContent=task/);
 assert.match(walkthrough,/requestedMission/);
 assert.ok(walkthrough.includes('li.id="walk-"+mission.id'));
});
