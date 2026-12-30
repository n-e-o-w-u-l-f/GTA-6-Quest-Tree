import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("QuestTree UI does not describe unverified graph edges as prerequisites", async () => {
  const html = await readFile(new URL("../quest-tree.html", import.meta.url), "utf8");

  assert.doesNotMatch(html, /verfolge Voraussetzungen/i);
  assert.match(html, /Linien zeigen Reihenfolge oder Questgruppen-Kontext, nicht automatisch harte Missionsvoraussetzungen/i);
});
