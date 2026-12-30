import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";

const pages=["map.html","quest-tree.html","walkthrough.html"];
const labels=["Weltkarte","Quest-Tree","Walkthrough"];

test("all primary views expose one consistent, accessible navigation",()=>{
 for(const page of pages){
  const html=readFileSync(new URL("../"+page,import.meta.url),"utf8");
  assert.match(html,/aria-label="Hauptnavigation"/,page+" has primary navigation");
  for(const label of labels)assert.ok(html.includes(label),page+" links "+label);
  assert.match(html,/view-transition\.js/,page+" loads transition controller");
 }
});

test("all primary view destinations exist",()=>{
 for(const page of pages)assert.ok(existsSync(new URL("../"+page,import.meta.url)),page+" exists");
});

test("walkthrough sends selected missions to the quest tree without inventing map deep links",()=>{
 const source=readFileSync(new URL("../walkthrough.js",import.meta.url),"utf8");
 assert.ok(source.includes('quest.href="./quest-tree.html?mission="'));
 assert.ok(source.includes('map.href="./map.html"'));
});

test("view transition controller uses Web Animations and respects reduced motion",()=>{
 const source=readFileSync(new URL("../view-transition.js",import.meta.url),"utf8");
 assert.match(source,/\.animate\(/);
 assert.match(source,/prefers-reduced-motion/);
 assert.match(source,/data-view-link/);
});
