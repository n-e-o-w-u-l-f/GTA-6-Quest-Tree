import test from "node:test";
import assert from "node:assert/strict";
import { MAP_ZOOM_STOPS, getZoomStage, formatTileUrl, MAP_TILE_BOUNDS, isTileInBounds } from "../map-core.js";

test("the world map starts at full Leonida overview and exposes five additional zoom levels", () => {
  assert.equal(MAP_ZOOM_STOPS[0], 0);
  assert.deepEqual(MAP_ZOOM_STOPS.slice(1, 6), [1, 2, 3, 4, 5]);
  assert.equal(MAP_ZOOM_STOPS.length, 26);
});

test("zoom stages describe progressively closer map detail", () => {
  const stages = MAP_ZOOM_STOPS.map(getZoomStage);
  assert.equal(stages[0].id, "world");
  assert.equal(stages[1].id, "regions");
  assert.equal(stages[4].id, "streets");
  assert.equal(stages[5].id, "close");
  assert.equal(stages[6].id, "native-max");
  assert.equal(stages[7].id, "upscale");
  assert.equal(stages[21].id, "ultra-1");
  assert.equal(stages[25].id, "ultra-5");
});

test("tile URLs follow GTADB's z/z,y,x file convention", () => {
  assert.equal(formatTileUrl(4, 12, 19), "https://raw.githubusercontent.com/rolux/gtadb.org/main/maps/tiles/6/day/4/4,19,12.jpg");
});

test("map bounds reflect the verified tile coverage and stay finite", () => {
  assert.deepEqual(MAP_TILE_BOUNDS, { south: -1024, west: 0, north: 0, east: 1024 });
  assert.ok(Object.values(MAP_TILE_BOUNDS).every(Number.isFinite));
});

test("tile requests outside the published Z0-Z6 coverage are rejected", () => {
  assert.equal(isTileInBounds(0, 0, 0), true);
  assert.equal(isTileInBounds(6, 167, 206), true);
  assert.equal(isTileInBounds(6, 168, 206), false);
  assert.equal(isTileInBounds(7, 0, 0), false);
});

test("the map exposes 26 ordered zoom positions, including five ultra-close levels", () => {
  assert.equal(MAP_ZOOM_STOPS.length, 26);
  assert.deepEqual(MAP_ZOOM_STOPS, Array.from({ length: 26 }, (_, index) => index));
  assert.equal(getZoomStage(21).id, "ultra-1");
  assert.equal(getZoomStage(25).id, "ultra-5");
});

test("zoom metadata distinguishes magnification from real source detail", () => {
  assert.equal(getZoomStage(6).nativeDetail, true);
  assert.equal(getZoomStage(7).nativeDetail, false);
  assert.equal(getZoomStage(25).nativeDetail, false);
});

test("map feature validation accepts POIs and NPC routes with sourced coordinates", async () => {
  const { validateMapFeatureCollection } = await import("../map-core.js");
  assert.equal(validateMapFeatureCollection({
    pois: [{ id: "poi-1", name: "Test", x: 120, y: -300, source: "mission script", status: "confirmed" }],
    npcRoutes: [{ id: "route-1", npc: "Test NPC", name: "Patrol", points: [{ x: 10, y: -10 }, { x: 20, y: -20 }], source: "gameplay capture", status: "observed" }],
    npcZones: [{ id: "zone-1", npc: "Test NPC", name: "Patrol area", polygon: [{ x: 1, y: -1 }, { x: 2, y: -1 }, { x: 2, y: -2 }], source: "gameplay capture", status: "observed" }]
  }), true);
});

test("map feature validation rejects unsourced or incomplete NPC routes", async () => {
  const { validateMapFeatureCollection } = await import("../map-core.js");
  assert.equal(validateMapFeatureCollection({
    pois: [{ id: "poi-1", name: "Guess", x: 1, y: 2, source: "", status: "confirmed" }],
    npcRoutes: [{ id: "route-1", npc: "NPC", name: "Route", points: [{ x: 1, y: 2 }], source: "guess", status: "hypothesis" }],
    npcZones: []
  }), false);
});

test("every dialogue unlock condition is exposed as a map research record", async () => {
  const { mapEvidence } = await import("../data/map-evidence.js");
  const { dialogueEvidence } = await import("../data/dialogue-index.js");
  const expected = dialogueEvidence.reduce((sum, item) => sum + (item.conditions || []).length, 0);
  assert.equal(mapEvidence.length, expected);
  assert.ok(mapEvidence.every(item => item.id && item.evidenceId && item.condition && typeof item.sourceUrl === "string"));
});

test("unknown dialogue locations stay unpinned instead of receiving invented coordinates", async () => {
  const { mapEvidence, MAP_EVIDENCE_LOCATIONS } = await import("../data/map-evidence.js");
  assert.ok(mapEvidence.length > 0);
  assert.deepEqual(Object.keys(MAP_EVIDENCE_LOCATIONS), []);
});

test("world-time ledger distinguishes clock UI, weekday reports and calendar inference", async () => {
  const { WORLD_TIME_EVIDENCE } = await import("../data/world-time-evidence.js");
  const phone = WORLD_TIME_EVIDENCE.find(item => item.id === "phone-clock");
  const weekday = WORLD_TIME_EVIDENCE.find(item => item.id === "rita-tuesday-cemetery");
  const calendar = WORLD_TIME_EVIDENCE.find(item => item.id === "no-general-calendar");
  assert.equal(phone.status, "IN_GAME_UI");
  assert.equal(weekday.status, "REPORTED_OBSERVATION");
  assert.equal(calendar.status, "UNKNOWN");
});

test("celestial ledger records Virgo observations without promoting them to confirmed triggers", async () => {
  const { CELESTIAL_EVIDENCE } = await import("../data/celestial-evidence.js");
  const virgo = CELESTIAL_EVIDENCE.find(item => item.id === "dalton-virgo-room");
  assert.ok(virgo);
  assert.equal(virgo.status, "COMMUNITY_OBSERVATION");
  assert.ok(virgo.openQuestions.length >= 3);
});

test("world-time evidence includes extracted seasons, date fields and expiring opportunities", async () => {
  const { WORLD_TIME_EVIDENCE } = await import("../data/world-time-evidence.js");
  assert.equal(WORLD_TIME_EVIDENCE.find(item => item.id === "four-season-weather-config").status, "EXTRACTED_DATA_REPORT");
  assert.equal(WORLD_TIME_EVIDENCE.find(item => item.id === "script-date-check").status, "EXTRACTED_CODE_REPORT");
  assert.ok(WORLD_TIME_EVIDENCE.some(item => item.id === "hourglass-expiring-opportunity"));
  assert.ok(WORLD_TIME_EVIDENCE.some(item => item.id === "npc-schedule-index"));
});

test("time/weather gated mystery and same-day performance conditions enter map evidence index", async () => {
  const { dialogueEvidence } = await import("../data/dialogue-index.js");
  const { mapEvidence } = await import("../data/map-evidence.js");
  for (const id of ["ghost-ship-night-season-gate", "jose-bermudez-russo-time-rain-gate", "vicki-public-show-same-day-window"]) {
    assert.ok(dialogueEvidence.some(item => item.id === id));
    assert.ok(mapEvidence.some(item => item.evidenceId === id));
  }
});

test("NPC and phone notification clock windows are linked from Quest Tree to map evidence", async () => {
  const { dialogueEvidence } = await import("../data/dialogue-index.js");
  const { mapEvidence } = await import("../data/map-evidence.js");
  for (const id of ["andy-time-weather-greeting-windows", "phone-message-clock-windows"]) {
    assert.ok(dialogueEvidence.some(item => item.id === id));
    assert.ok(mapEvidence.some(item => item.evidenceId === id));
  }
});

test("Dalton March 1982 sky alignment remains a hypothesis with explicit validation questions", async () => {
  const { CELESTIAL_EVIDENCE } = await import("../data/celestial-evidence.js");
  const lead = CELESTIAL_EVIDENCE.find(item => item.id === "dalton-march-1982-sky-alignment");
  assert.ok(lead);
  assert.equal(lead.status, "UNVERIFIED_COMMUNITY_HYPOTHESIS");
  assert.ok(lead.openQuestions.length >= 4);
});


test("POI sprite resolution uses only an exact catalog mapping and has no generic fallback", async () => {
  const { resolvePoiSprite } = await import("../map-core.js");
  const catalog = [{
    id: "gas-station",
    blip: "blip_ambient_store_gas_station",
    spriteUrl: "https://sixstarmods.com/assets/img/blips/blip_ambient_store_gas_station.webp"
  }];
  assert.equal(resolvePoiSprite({ iconId: "gas-station" }, catalog), catalog[0].spriteUrl);
  assert.equal(resolvePoiSprite({ blip: "blip_ambient_store_gas_station" }, catalog), catalog[0].spriteUrl);
  assert.equal(resolvePoiSprite({ iconId: "unknown" }, catalog), null);
  assert.equal(resolvePoiSprite({ category: "unknown" }, catalog), null);
});
