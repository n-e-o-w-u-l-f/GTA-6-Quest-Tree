export const MAP_ZOOM_STOPS = Object.freeze([0, 1, 2, 3, 4, 5, 6, 7.5]);

export const MAP_TILE_BOUNDS = Object.freeze({
  south: -1024,
  west: 0,
  north: 0,
  east: 1024
});

export const MAP_TILE_RANGES = Object.freeze({\n  0: { minX: 0, maxX: 2, minY: 0, maxY: 3 },\n  1: { minX: 1, maxX: 5, minY: 1, maxY: 6 },\n  2: { minX: 2, maxX: 10, minY: 2, maxY: 12 },\n  3: { minX: 4, maxX: 20, minY: 4, maxY: 25 },\n  4: { minX: 8, maxX: 41, minY: 8, maxY: 51 },\n  5: { minX: 17, maxX: 83, minY: 17, maxY: 103 },\n  6: { minX: 34, maxX: 167, minY: 34, maxY: 206 }\n});\n\nexport function isTileInBounds(z, x, y) {\n  const range = MAP_TILE_RANGES[z];\n  return Boolean(range && Number.isInteger(x) && Number.isInteger(y) && x >= range.minX && x <= range.maxX && y >= range.minY && y <= range.maxY);\n}\n\nexport const MAP_TILE_BASE =
  "https://raw.githubusercontent.com/rolux/gtadb.org/main/maps/tiles/6/day";

const ZOOM_STAGES = Object.freeze([
  { id: "world", label: "Leonida gesamt", detail: "Gesamter Bundesstaat · Küsten und Inseln" },
  { id: "regions", label: "Regionen", detail: "Counties · Landschaftsräume · Fernstraßen" },
  { id: "towns", label: "Städte & Küsten", detail: "Städte · Häfen · Inselgruppen" },
  { id: "districts", label: "Stadtteile", detail: "Stadtstruktur · Gewässer · Verkehrsachsen" },
  { id: "streets", label: "Straßenebene", detail: "Straßenzüge · lokale Orientierung" },
  { id: "close", label: "Nahansicht", detail: "Feine Kartendetails der verfügbaren Quelldaten" },
  { id: "buildings", label: "Gebäudedetails", detail: "Native Tile-Auflösung erreicht" },
  { id: "upscale", label: "Maximalzoom", detail: "Über native Auflösung hinaus vergrößert" }
]);

export function getZoomStage(zoom) {
  const index = MAP_ZOOM_STOPS.reduce((current, stop, i) => zoom >= stop ? i : current, 0);
  return ZOOM_STAGES[index];
}

export function formatTileUrl(z, x, y, base = MAP_TILE_BASE) {
  if (![z, x, y].every(Number.isInteger) || z < 0 || z > 6 || x < 0 || y < 0) {
    throw new RangeError("Tile coordinates must be non-negative integers and z must be 0..6.");
  }
  return `${base.replace(/\/+$/, "")}/${z}/${z},${y},${x}.jpg`;
}
