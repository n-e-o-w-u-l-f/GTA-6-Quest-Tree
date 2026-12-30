export const MAP_ZOOM_STOPS = Object.freeze(Array.from({ length: 26 }, (_, index) => index));

export const MAP_NATIVE_MAX_ZOOM = 6;
export const MAP_ULTRA_ZOOM_START = 21;
export const MAP_TILE_BOUNDS = Object.freeze({
  south: -1024,
  west: 0,
  north: 0,
  east: 1024
});

export const MAP_TILE_RANGES = Object.freeze({
  0: { minX: 0, maxX: 2, minY: 0, maxY: 3 },
  1: { minX: 1, maxX: 5, minY: 1, maxY: 6 },
  2: { minX: 2, maxX: 10, minY: 2, maxY: 12 },
  3: { minX: 4, maxX: 20, minY: 4, maxY: 25 },
  4: { minX: 8, maxX: 41, minY: 8, maxY: 51 },
  5: { minX: 17, maxX: 83, minY: 17, maxY: 103 },
  6: { minX: 34, maxX: 167, minY: 34, maxY: 206 }
});

export function isTileInBounds(z, x, y) {
  const range = MAP_TILE_RANGES[z];
  return Boolean(range && Number.isInteger(x) && Number.isInteger(y) && x >= range.minX && x <= range.maxX && y >= range.minY && y <= range.maxY);
}

export const MAP_TILE_BASE =
  "https://raw.githubusercontent.com/rolux/gtadb.org/main/maps/tiles/6/day";

const ZOOM_STAGES = Object.freeze([
  { id: "world", label: "Leonida gesamt", detail: "Gesamter Bundesstaat · Küsten und Inseln" },
  { id: "regions", label: "Regionen", detail: "Counties · Landschaftsräume · Fernstraßen" },
  { id: "towns", label: "Städte & Küsten", detail: "Städte · Häfen · Inselgruppen" },
  { id: "districts", label: "Stadtteile", detail: "Stadtstruktur · Gewässer · Verkehrsachsen" },
  { id: "streets", label: "Straßenebene", detail: "Straßenzüge · lokale Orientierung" },
  { id: "close", label: "Nahansicht", detail: "Feine Kartendetails der verfügbaren Quelldaten" },
  { id: "native-max", label: "Maximale Quelldetails", detail: "Letzte native Kartenkachelstufe", nativeDetail: true },
  { id: "upscale", label: "Vergrößerung", detail: "Ab hier wird die vorhandene Karte hochskaliert" },
  { id: "upscale-2", label: "Detailzoom 8", detail: "Vergrößerung ohne zusätzliche Quelldetails" },
  { id: "upscale-3", label: "Detailzoom 9", detail: "Vergrößerung ohne zusätzliche Quelldetails" },
  { id: "upscale-4", label: "Detailzoom 10", detail: "Vergrößerung ohne zusätzliche Quelldetails" },
  { id: "upscale-5", label: "Detailzoom 11", detail: "Vergrößerung ohne zusätzliche Quelldetails" },
  { id: "upscale-6", label: "Detailzoom 12", detail: "Vergrößerung ohne zusätzliche Quelldetails" },
  { id: "upscale-7", label: "Detailzoom 13", detail: "Vergrößerung ohne zusätzliche Quelldetails" },
  { id: "upscale-8", label: "Detailzoom 14", detail: "Vergrößerung ohne zusätzliche Quelldetails" },
  { id: "upscale-9", label: "Detailzoom 15", detail: "Vergrößerung ohne zusätzliche Quelldetails" },
  { id: "upscale-10", label: "Detailzoom 16", detail: "Vergrößerung ohne zusätzliche Quelldetails" },
  { id: "upscale-11", label: "Detailzoom 17", detail: "Vergrößerung ohne zusätzliche Quelldetails" },
  { id: "upscale-12", label: "Detailzoom 18", detail: "Vergrößerung ohne zusätzliche Quelldetails" },
  { id: "upscale-13", label: "Detailzoom 19", detail: "Vergrößerung ohne zusätzliche Quelldetails" },
  { id: "upscale-14", label: "Detailzoom 20", detail: "Vergrößerung ohne zusätzliche Quelldetails" },
  { id: "ultra-1", label: "Ultra-Nah 1", detail: "Zusätzliche Vergrößerung · keine neuen Bilddaten" },
  { id: "ultra-2", label: "Ultra-Nah 2", detail: "Zusätzliche Vergrößerung · keine neuen Bilddaten" },
  { id: "ultra-3", label: "Ultra-Nah 3", detail: "Zusätzliche Vergrößerung · keine neuen Bilddaten" },
  { id: "ultra-4", label: "Ultra-Nah 4", detail: "Zusätzliche Vergrößerung · keine neuen Bilddaten" },
  { id: "ultra-5", label: "Ultra-Nah 5", detail: "Zusätzliche Vergrößerung · keine neuen Bilddaten" }
]);

export function getZoomStage(zoom) {
  const index = Math.max(0, Math.min(25, Math.floor(zoom)));
  return ZOOM_STAGES[index];
}

export function formatTileUrl(z, x, y, base = MAP_TILE_BASE) {
  if (![z, x, y].every(Number.isInteger) || z < 0 || z > MAP_NATIVE_MAX_ZOOM || x < 0 || y < 0) {
    throw new RangeError("Tile coordinates must be non-negative integers and z must be 0..6.");
  }
  return `${base.replace(/\/+$/, "")}/${z}/${z},${y},${x}.jpg`;
}

export function validateMapFeatureCollection(collection) {
  if (!collection || !Array.isArray(collection.pois) || !Array.isArray(collection.npcRoutes) || !Array.isArray(collection.npcZones)) return false;
  const validStatus = new Set(["confirmed", "observed", "probable", "hypothesis"]);
  const validSource = (value) => typeof value === "string" && value.trim().length > 0;
  const validPoint = (point) => point && Number.isFinite(point.x) && Number.isFinite(point.y);
  const validBase = (feature) => feature && typeof feature.id === "string" && feature.id.trim() && typeof feature.name === "string" && feature.name.trim() && validSource(feature.source) && validStatus.has(feature.status);
  const uniqueIds = new Set();
  for (const feature of [...collection.pois, ...collection.npcRoutes, ...collection.npcZones]) {
    if (!validBase(feature) || uniqueIds.has(feature.id)) return false;
    uniqueIds.add(feature.id);
  }
  if (!collection.pois.every((feature) => validPoint(feature) && typeof feature.category === "string" && feature.category.trim())) return false;
  if (!collection.npcRoutes.every((feature) => typeof feature.npc === "string" && feature.npc.trim() && Array.isArray(feature.points) && feature.points.length >= 2 && feature.points.every(validPoint))) return false;
  if (!collection.npcZones.every((feature) => typeof feature.npc === "string" && feature.npc.trim() && Array.isArray(feature.polygon) && feature.polygon.length >= 3 && feature.polygon.every(validPoint))) return false;
  return true;
}


/**
 * Resolve a POI's original GTA VI blip sprite by explicit catalog ID or exact
 * in-game blip name. Unknown mappings return null; callers must not invent a
 * generic replacement icon.
 */
export function resolvePoiSprite(poi, catalog) {
  if (!poi || !Array.isArray(catalog)) return null;
  const entry = catalog.find((item) =>
    (poi.iconId && item.id === poi.iconId) ||
    (poi.blip && item.blip === poi.blip)
  );
  return typeof entry?.spriteUrl === "string" && entry.spriteUrl.trim()
    ? entry.spriteUrl
    : null;
}
