import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

test("the published root entry point opens the Leonida world map, not the quest graph", () => {
  assert.match(html, /http-equiv="refresh" content="0;url=\.\/map\.html"/);
  assert.match(html, /window\.location\.replace\("\.\/map\.html"\)/);
  assert.match(html, /href="\.\/map\.html"/);
  assert.match(html, /href="\.\/quest-tree\.html"/);
});
