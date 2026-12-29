import test from "node:test";
import assert from "node:assert/strict";
import { MAP_ZOOM_STOPS, getZoomStage, formatTileUrl, MAP_TILE_BOUNDS, isTileInBounds } from "../map-core.js";

test("the world map starts at full Leonida overview and exposes five additional zoom levels", () => {
  assert.equal(MAP_ZOOM_STOPS[0], 0);
  assert.deepEqual(MAP_ZOOM_STOPS.slice(1, 6), [1, 2, 3, 4, 5]);
  assert.equal(MAP_ZOOM_STOPS.length, 8);
});

test("zoom stages describe progressively closer map detail", () => {
  const stages = MAP_ZOOM_STOPS.map(getZoomStage);
  assert.equal(stages[0].id, "world");
  assert.equal(stages[1].id, "regions");
  assert.equal(stages[4].id, "streets");
  assert.equal(stages[5].id, "close");
  assert.equal(stages[6].id, "buildings");
  assert.equal(stages[7].id, "upscale");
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
  assert.equal(getZoomStage(20).id, "ultra-1");
  assert.equal(getZoomStage(25).id, "ultra-6");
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
