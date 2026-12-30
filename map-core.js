/** Local-only Leonida raster map contract. Coordinates use native source pixels. */
export const MAP_TILE_SIZE = 256;

export function validateTileManifest(manifest) {
  if (!manifest || manifest.schemaVersion !== 1) return false;
  if (manifest.status === "awaiting_source") return Array.isArray(manifest.levels) && manifest.levels.length === 0;
  if (manifest.status !== "ready" || !Number.isInteger(manifest.width) || manifest.width < 1 ||
      !Number.isInteger(manifest.height) || manifest.height < 1 ||
      !Number.isInteger(manifest.maxZoom) || manifest.maxZoom < 0 || manifest.maxZoom > 25 ||
      !Array.isArray(manifest.levels) || manifest.levels.length !== manifest.maxZoom + 1) return false;
  for (let z = 0; z <= manifest.maxZoom; z += 1) {
    const level = manifest.levels[z];
    const divisor = 2 ** (manifest.maxZoom - z);
    const expectedWidth = Math.max(1, Math.floor(manifest.width / divisor));
    const expectedHeight = Math.max(1, Math.floor(manifest.height / divisor));
    if (!level || level.zoom !== z || !Number.isInteger(level.width) || !Number.isInteger(level.height) ||
        level.width !== expectedWidth || level.height !== expectedHeight ||
        level.tileSize !== MAP_TILE_SIZE || !Number.isInteger(level.tilesX) || !Number.isInteger(level.tilesY) ||
        level.tilesX !== Math.ceil(level.width / MAP_TILE_SIZE) || level.tilesY !== Math.ceil(level.height / MAP_TILE_SIZE) ||
        typeof level.path !== "string" || !level.path.startsWith("./assets/maps/tiles/")) return false;
  }
  return manifest.levels[manifest.maxZoom].width === manifest.width &&
    manifest.levels[manifest.maxZoom].height === manifest.height;
}

export function getAvailableZoomStages(manifest) {
  if (!manifest || manifest.status !== "ready" || !Array.isArray(manifest.levels)) return [];
  return manifest.levels.map((level) => ({
    id: level.zoom === 0 ? "world" : `detail-${level.zoom}`,
    zoom: level.zoom,
    label: level.zoom === 0 ? "Leonida gesamt" : `Detailstufe ${level.zoom}`,
    detail: `${level.width.toLocaleString("de-DE")} × ${level.height.toLocaleString("de-DE")} native Bildpixel`,
    nativeDetail: true,
    tiles: level.tilesX * level.tilesY
  }));
}

export function getZoomStage(zoom, manifest) {
  const stages = getAvailableZoomStages(manifest);
  if (!stages.length) return { id: "source-missing", zoom: 0, label: "Kartenquelle fehlt", detail: "Original-Kartenmaterial wurde noch nicht importiert.", nativeDetail: false, tiles: 0 };
  return stages[Math.max(0, Math.min(stages.length - 1, Math.round(zoom)))];
}

export function tileUrl(level, x, y) {
  if (![level, x, y].every(Number.isInteger) || level < 0 || x < 0 || y < 0) throw new RangeError("Tile coordinates must be non-negative integers.");
  return `./assets/maps/tiles/${level}/${x}_${y}.webp`;
}

export function nativeMapBounds(manifest) {
  if (!manifest || manifest.status !== "ready") return null;
  const scale = 2 ** manifest.maxZoom;
  return { south: -manifest.height / scale, west: 0, north: 0, east: manifest.width / scale };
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

export function resolvePoiSprite(poi, catalog) {
  if (!poi || !Array.isArray(catalog)) return null;
  const entry = catalog.find((item) => (poi.iconId && item.id === poi.iconId) || (poi.blip && item.blip === poi.blip));
  return typeof entry?.spriteUrl === "string" && entry.spriteUrl.trim() ? entry.spriteUrl : null;
}
