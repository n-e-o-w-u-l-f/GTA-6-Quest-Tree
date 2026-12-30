import test from "node:test";
import assert from "node:assert/strict";
import { MAP_TILE_SIZE, getAvailableZoomStages, getZoomStage, nativeMapBounds, tileUrl, validateTileManifest } from "../map-core.js";
import manifest from "../data/map-tile-manifest.json" with { type: "json" };

const ready = {
  schemaVersion: 1, status: "ready", width: 2048, height: 3072, maxZoom: 3, tileSize: 256,
  levels: [0,1,2,3].map((zoom) => {
    const width = Math.ceil(2048 / (2 ** (3 - zoom)));
    const height = Math.ceil(3072 / (2 ** (3 - zoom)));
    return { zoom, width, height, tileSize: 256, tilesX: Math.ceil(width / 256), tilesY: Math.ceil(height / 256), path: `./assets/maps/tiles/${zoom}/` };
  })
};

test("source-missing manifest exposes no invented zoom levels", () => {
  assert.equal(validateTileManifest(manifest), true);
  assert.deepEqual(getAvailableZoomStages(manifest), []);
  assert.equal(getZoomStage(12, manifest).id, "source-missing");
});
test("each available zoom has its own raster resolution", () => {
  assert.equal(validateTileManifest(ready), true);
  const stages = getAvailableZoomStages(ready);
  assert.equal(stages.length, 4);
  assert.deepEqual(stages.map((stage) => stage.zoom), [0,1,2,3]);
  assert.ok(stages.every((stage) => stage.nativeDetail));
  assert.deepEqual(stages.map((stage) => stage.tiles), [2,6,24,96]);
});
test("portrait raster bounds preserve its aspect ratio", () => {
  const bounds = nativeMapBounds(ready);
  assert.equal(bounds.east / -bounds.south, 2048 / 3072);
  assert.ok(-bounds.south > bounds.east);
});
test("tile addressing is local and rejects invalid coordinates", () => {
  assert.equal(MAP_TILE_SIZE, 256);
  assert.equal(tileUrl(5, 12, 8), "./assets/maps/tiles/5/12_8.webp");
  assert.throws(() => tileUrl(6, -1, 0), RangeError);
});
test("manifest cannot advertise levels without native rasters", () => {
  assert.equal(validateTileManifest({ ...ready, maxZoom: 5 }), false);
  const invalid = structuredClone(ready);
  invalid.levels[2].width = 900;
  assert.equal(validateTileManifest(invalid), false);
});
