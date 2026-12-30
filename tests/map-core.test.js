import test from "node:test";
import assert from "node:assert/strict";
import { MAP_TILE_SIZE, getAvailableZoomStages, getZoomStage, nativeMapBounds, tileTemplate, validateTileManifest, worldToMapPoint, mapToWorldPoint } from "../map-core.js";
import manifest from "../data/map-tile-manifest.json" with { type: "json" };

const sixngLayers = ["terrain","surfaces","buildings","navmesh","density","gaps","lod","water"].map(name => ({name,description:name,minZoom:0,maxNativeZoom:6}));
const ready = {
  schemaVersion: 2, status: "ready", width: 7936, height: 9600, maxZoom: 6, tileSize: 256,
  tileBaseUrl: "./work/gta6-map/tiles",
  world: { x0: -10240, y1: 10496, cellMeters: 2, sourceCellMeters: 2, widthMeters: 15872, heightMeters: 19200 },
  layers: sixngLayers,
  levels: Array.from({length:7},(_,zoom)=> {
    const divisor=2**(6-zoom), width=Math.ceil(7936/divisor), height=Math.ceil(9600/divisor);
    return {zoom,width,height,tileSize:256,tilesX:Math.ceil(width/256),tilesY:Math.ceil(height/256)};
  })
};
const aerialReady = {
  ...ready, width: 31744, height: 38400, maxZoom: 8,
  world: { ...ready.world, cellMeters: 0.5 },
  layers: [...sixngLayers, {name:"aerial",description:"Own-game Map3D render",minZoom:0,maxNativeZoom:8}],
  levels: Array.from({length:9},(_,zoom)=> {
    const divisor=2**(8-zoom), width=Math.ceil(31744/divisor), height=Math.ceil(38400/divisor);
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
  assert.ok(stages[6].nativeLayers.includes("terrain"));
});
test("orthorectified aerial mosaic adds two finer native levels", () => {
  assert.equal(validateTileManifest(aerialReady), true);
  const stages=getAvailableZoomStages(aerialReady);
  assert.equal(stages.length,9);
  assert.deepEqual(stages[7].nativeLayers,["aerial"]);
  assert.deepEqual(stages[8].nativeLayers,["aerial"]);
  assert.equal(aerialReady.layers.find(x=>x.name==="terrain").maxNativeZoom,6);
});
test("portrait bounds preserve the world aspect ratio", () => {
  const b=nativeMapBounds(ready);
  assert.equal(b.east/-b.south,7936/9600);
  assert.ok(-b.south>b.east);
});
test("RAGE metre coordinates round-trip to map coordinates", () => {
  assert.deepEqual(worldToMapPoint({x:-10240,y:10496},ready),[0,0]);
  const p=worldToMapPoint({x:5632,y:-8704},ready);
  assert.deepEqual(p,[-150,124]);
  assert.deepEqual(mapToWorldPoint({lat:p[0],lng:p[1]},ready),{x:5632,y:-8704});
  assert.deepEqual(worldToMapPoint({x:5632,y:-8704},aerialReady),[-150,124]);
});
test("tile templates are local-only and layer-scoped", () => {
  assert.equal(MAP_TILE_SIZE,256);
  assert.equal(tileTemplate(ready.tileBaseUrl,"terrain"),"./work/gta6-map/tiles/terrain/{z}/{x}_{y}.png");
  assert.throws(()=>tileTemplate("https://tiles.example","terrain"),TypeError);
  assert.throws(()=>tileTemplate(ready.tileBaseUrl,"../external"),TypeError);
});
test("manifest rejects missing, mis-scaled and unsupported native levels", () => {
  assert.equal(validateTileManifest({...ready,maxZoom:7}),false);
  const invalid=structuredClone(ready);
  invalid.levels[3].width+=1;
  assert.equal(validateTileManifest(invalid),false);
  const invalidLayer=structuredClone(aerialReady);
  invalidLayer.layers.find(x=>x.name==="aerial").minZoom=9;
  assert.equal(validateTileManifest(invalidLayer),false);
});
