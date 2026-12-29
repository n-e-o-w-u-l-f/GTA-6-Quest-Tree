import { MAP_TILE_BOUNDS, MAP_TILE_BASE, MAP_ZOOM_STOPS, getZoomStage, formatTileUrl, isTileInBounds } from "./map-core.js";

const $ = (id) => document.getElementById(id);
const bounds = [[MAP_TILE_BOUNDS.south, MAP_TILE_BOUNDS.west], [MAP_TILE_BOUNDS.north, MAP_TILE_BOUNDS.east]];

const map = L.map("leonida-map", {
  crs: L.CRS.Simple,
  minZoom: 0,
  maxZoom: 7.5,
  zoomSnap: 0.25,
  zoomDelta: 0.5,
  zoomControl: false,
  attributionControl: false,
  preferCanvas: true,
  zoomAnimation: true
});

class GtadbDayLayer extends L.GridLayer {
  createTile(coords, done) {
    if (!isTileInBounds(coords.z, coords.x, coords.y)) {
      const empty = document.createElement("div");
      empty.className = "gtadb-tile-empty";
      queueMicrotask(() => done(undefined, empty));
      return empty;
    }
    const url = formatTileUrl(coords.z, coords.x, coords.y);
    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    img.draggable = false;
    img.onload = () => { img.onload = null; img.onerror = null; done(undefined, img); };
    img.onerror = () => {
      img.onload = null;
      img.onerror = null;
      img.style.visibility = "hidden";
      done(new Error("Kartenkachel konnte nicht geladen werden: " + url), img);
    };
    img.src = url;
    return img;
  }
}

const baseTiles = new GtadbDayLayer({
  tileSize: 256,
  minZoom: 0,
  maxNativeZoom: 6,
  maxZoom: 8,
  noWrap: true,
  bounds,
  keepBuffer: 4,
  updateWhenZooming: false,
  updateWhenIdle: false,
  attribution: "Map tiles © GTADB.ORG and contributors · CC BY 4.0"
}).addTo(map);
