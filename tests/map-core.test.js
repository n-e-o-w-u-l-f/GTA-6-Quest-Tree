import test from "node:test";
import assert from "node:assert/strict";
import { MAP_TILE_SIZE, getAvailableZoomStages, getZoomStage, nativeMapBounds, tileTemplate, validateTileManifest, worldToMapPoint, mapToWorldPoint } from "../map-core.js";
import manifest from "../data/map-tile-manifest.json" with { type: "json" };

const ready = {
  schemaVersion: 2, status: "ready", width: 7936, height: 9600, maxZoom: 6, tileSize: 256,
  tileBaseUrl: "./work/gta6-map/tiles",
  world: { x0: -10240, y1: 10496, cellMeters: 2 },
  layers: ["terrain","surfaces","buildings","navmesh","density","gaps","lod","water"].map(name => ({name,description:name})),
  levels: Array.from({length:7},(_,zoom)=> {
    const divisor=2**(6-zoom), width=Math.ceil(7936/divisor), height=Math.ceil(9600/divisor);
    return {zoom,width,height,tileSize:256,tilesX:Math.ceil(width/256),tilesY:Math.ceil(height/256)};
  })
};

test("source-missing manifest exposes no invented zoom levels", () => {
  assert.equal(validateTileManifest(manifest), true);
  assert.deepEqual(getAvailableZoomStages(manifest), []);
  assert.equal(getZoomStage(12, manifest).id, "source-missing");
});
test("SixNG manifest exposes seven independent native tile levels", () => {
  assert.equal(validateTileManifest(ready), true);
  const stages=getAvailableZoomStages(ready);
  assert.equal(stages.length,7);
  assert.deepEqual(stages.map(x=>x.zoom),[0,1,2,3,4,5,6]);
  assert.ok(stages.every(x=>x.nativeDetail));
  assert.equal(stages[6].detail,"7.936 × 9.600 Rasterpixel · Z6".replace("7.936","7.936").replace("9.600","9.600"));
});
test("SixNG world bounds preserve portrait aspect ratio", () => {
  const b=nativeMapBounds(ready);
  assert.equal(b.east/-b.south,7936/9600);
  assert.ok(-b.south>b.east);
});
test("RAGE metre coordinates round-trip to map coordinates", () => {
  assert.deepEqual(worldToMapPoint({x:-10240,y:10496},ready),[0,0]);
  const p=worldToMapPoint({x:5376,y:-8704},ready);
  assert.deepEqual(p,[-150,124]);
  assert.deepEqual(mapToWorldPoint({lat:p[0],lng:p[1]},ready),{x:5376,y:-8704});
});
test("tile templates are local-only and layer-scoped", () => {
  assert.equal(MAP_TILE_SIZE,256);
  assert.equal(tileTemplate(ready.tileBaseUrl,"terrain"),"./work/gta6-map/tiles/terrain/{z}/{x}_{y}.png");
  assert.throws(()=>tileTemplate("https://tiles.example","terrain"),TypeError);
  assert.throws(()=>tileTemplate(ready.tileBaseUrl,"../external"),TypeError);
});
test("manifest cannot advertise missing or incorrectly scaled raster levels", () => {
  assert.equal(validateTileManifest({...ready,maxZoom:7}),false);
  const invalid=structuredClone(ready);
  invalid.levels[3].width+=1;
  assert.equal(validateTileManifest(invalid),false);
});
