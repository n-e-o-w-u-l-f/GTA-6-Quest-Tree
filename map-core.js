/** SixNG-native Leonida raster contract. Coordinates use RAGE world metres. */
export const MAP_TILE_SIZE = 256;

export function validateTileManifest(manifest) {
  if (!manifest || manifest.schemaVersion !== 2) return false;
  if (manifest.status === "awaiting_source") return Array.isArray(manifest.levels) && manifest.levels.length === 0;
  if (manifest.status !== "ready" || !Number.isInteger(manifest.width) || manifest.width < 1 ||
      !Number.isInteger(manifest.height) || manifest.height < 1 ||
      !Number.isInteger(manifest.maxZoom) || manifest.maxZoom < 0 || manifest.maxZoom > 25 ||
      !Array.isArray(manifest.levels) || manifest.levels.length !== manifest.maxZoom + 1 ||
      !manifest.world || !Number.isFinite(manifest.world.x0) || !Number.isFinite(manifest.world.y1) ||
      !Number.isFinite(manifest.world.cellMeters) || manifest.world.cellMeters <= 0 ||
      typeof manifest.tileBaseUrl !== "string" || !manifest.tileBaseUrl.startsWith("./work/") ||
      manifest.tileBaseUrl.includes("..") || !Array.isArray(manifest.layers) ||
      !manifest.layers.some((layer) => layer.name === "terrain")) return false;
  const names = new Set();
  for (const layer of manifest.layers) {
    const minZoom = layer?.minZoom ?? 0;
    if (!layer || typeof layer.name !== "string" || !/^[a-z0-9_-]+$/.test(layer.name) ||
        names.has(layer.name) || !Number.isInteger(minZoom) || minZoom < 0 ||
        !Number.isInteger(layer.maxNativeZoom) || layer.maxNativeZoom < minZoom ||
        layer.maxNativeZoom > manifest.maxZoom) return false;
    names.add(layer.name);
  }
  for (let z = 0; z <= manifest.maxZoom; z += 1) {
    const level = manifest.levels[z];
    const divisor = 2 ** (manifest.maxZoom - z);
    const width = Math.ceil(manifest.width / divisor);
    const height = Math.ceil(manifest.height / divisor);
    if (!level || level.zoom !== z || level.width !== width || level.height !== height ||
        level.tileSize !== MAP_TILE_SIZE || level.tilesX !== Math.ceil(width / MAP_TILE_SIZE) ||
        level.tilesY !== Math.ceil(height / MAP_TILE_SIZE) ||
        !manifest.layers.some((layer) => (layer.minZoom ?? 0) <= z && layer.maxNativeZoom >= z)) return false;
  }
  return true;
}

export function getAvailableZoomStages(manifest) {
  if (!manifest || manifest.status !== "ready" || !Array.isArray(manifest.levels)) return [];
  return manifest.levels.map((level) => {
    const nativeLayers = manifest.layers
      .filter((layer) => (layer.minZoom ?? 0) <= level.zoom && layer.maxNativeZoom >= level.zoom)
      .map((layer) => layer.name);
    return {
      id: level.zoom === 0 ? "world" : `detail-${level.zoom}`,
      zoom: level.zoom,
      label: level.zoom === 0 ? "Leonida gesamt" : `Detailstufe ${level.zoom}`,
      detail: `${level.width.toLocaleString("de-DE")} × ${level.height.toLocaleString("de-DE")} Rasterpixel · Z${level.zoom} · ${nativeLayers.join(", ")}`,
      nativeDetail: nativeLayers.length > 0,
      nativeLayers,
      tilesX: level.tilesX,
      tilesY: level.tilesY
    };
  });
}

export function getZoomStage(zoom, manifest) {
  const stages = getAvailableZoomStages(manifest);
  if (!stages.length) return {
    id: "source-missing", zoom: 0, label: "Kartenquelle fehlt",
    detail: "SixNG-Weltdaten aus der eigenen Spielinstallation wurden noch nicht importiert.",
    nativeDetail: false, nativeLayers: []
  };
  return stages[Math.max(0, Math.min(stages.length - 1, Math.round(zoom)))];
}

export function tileTemplate(base, layer) {
  if (typeof base !== "string" || !base.startsWith("./work/") || base.includes("..") ||
      !/^[a-z0-9_-]+$/.test(layer)) throw new TypeError("Only local imported map tile paths are permitted.");
  return `${base.replace(/\/$/, "")}/${layer}/{z}/{x}_{y}.png`;
}

export function nativeMapBounds(manifest) {
  if (!manifest || manifest.status !== "ready") return null;
  const scale = 2 ** manifest.maxZoom;
  return { south: -manifest.height / scale, west: 0, north: 0, east: manifest.width / scale };
}

export function worldToMapPoint(point, manifest) {
  const unit = manifest.world.cellMeters * (2 ** manifest.maxZoom);
  return [(point.y - manifest.world.y1) / unit, (point.x - manifest.world.x0) / unit];
}

export function mapToWorldPoint(latLng, manifest) {
  const unit = manifest.world.cellMeters * (2 ** manifest.maxZoom);
  return { x: manifest.world.x0 + latLng.lng * unit, y: manifest.world.y1 + latLng.lat * unit };
}

export function validateMapFeatureCollection(collection) {
  if (!collection || !Array.isArray(collection.pois) || !Array.isArray(collection.npcRoutes) || !Array.isArray(collection.npcZones)) return false;
  const validStatus = new Set(["confirmed", "observed", "probable", "hypothesis"]);
  const validSource = (value) => typeof value === "string" && value.trim().length > 0;
  const validPoint = (point) => point && Number.isFinite(point.x) && Number.isFinite(point.y);
  const validBase = (feature) => feature && typeof feature.id === "string" && feature.id.trim() &&
    typeof feature.name === "string" && feature.name.trim() && validSource(feature.source) && validStatus.has(feature.status);
  const uniqueIds = new Set();
  for (const feature of [...collection.pois, ...collection.npcRoutes, ...collection.npcZones]) {
    if (!validBase(feature) || uniqueIds.has(feature.id)) return false;
    uniqueIds.add(feature.id);
  }
  if (!collection.pois.every((feature) => validPoint(feature) && typeof feature.category === "string" && feature.category.trim())) return false;
  if (!collection.npcRoutes.every((feature) => typeof feature.npc === "string" && feature.npc.trim() &&
      Array.isArray(feature.points) && feature.points.length >= 2 && feature.points.every(validPoint))) return false;
  if (!collection.npcZones.every((feature) => typeof feature.npc === "string" && feature.npc.trim() &&
      Array.isArray(feature.polygon) && feature.polygon.length >= 3 && feature.polygon.every(validPoint))) return false;
  return true;
}

export function resolvePoiSprite(poi, catalog) {
  if (!poi || !Array.isArray(catalog)) return null;
  const entry = catalog.find((item) => (poi.iconId && item.id === poi.iconId) || (poi.blip && item.blip === poi.blip));
  return typeof entry?.spriteUrl === "string" && entry.spriteUrl.trim() ? entry.spriteUrl : null;
}
