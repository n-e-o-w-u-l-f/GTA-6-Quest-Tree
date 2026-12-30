import test from "node:test";
import assert from "node:assert/strict";
import {relationLabel,relationClass} from "../app.js";

test("relationship labels distinguish sequence, grouping, context, and evidence",()=>{
 assert.equal(relationLabel("walkthrough-order"),"Walkthrough order · not a confirmed unlock requirement");
 assert.equal(relationLabel("questline"),"Questline sequence · unlock condition unverified");
 assert.equal(relationLabel("group-list"),"Quest group · related entries");
 assert.equal(relationLabel("chapter-context"),"Chapter context · not a confirmed prerequisite");
 assert.equal(relationLabel("dialogue-evidence"),"Dialogue / script evidence · not a confirmed prerequisite");
 assert.equal(relationLabel("future-relation"),"Unclassified relationship");
});

test("each relationship type has its own graph edge class",()=>{
 for(const relation of ["walkthrough-order","questline","group-list","chapter-context","dialogue-evidence"]) {
  assert.equal(relationClass(relation),"edge "+relation);
 }
 assert.equal(relationClass("future-relation"),"edge unknown");
});
