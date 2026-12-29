import { MAP_TILE_BOUNDS, getZoomStage, formatTileUrl, isTileInBounds } from "./map-core.js";

const $ = (id) => document.getElementById(id);
const bounds = L.latLngBounds(
  [MAP_TILE_BOUNDS.south, MAP_TILE_BOUNDS.west],
  [MAP_TILE_BOUNDS.north, MAP_TILE_BOUNDS.east]
);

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
    img.onload = () => {
      img.onload = null;
      img.onerror = null;
      done(undefined, img);
    };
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
  updateWhenIdle: false
}).addTo(map);

map.fitBounds(bounds, { animate: false, padding: [12, 12] });
map.setMaxBounds(L.latLngBounds([-1220, -220], [220, 1220]));

function updateZoomUI() {
  const zoom = map.getZoom();
  const stage = getZoomStage(zoom);
  $("zoom-stage").textContent = stage.label;
  $("zoom-detail").textContent = stage.detail;
  $("zoom-value").textContent = zoom.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  $("zoom-range").value = String(Math.min(5, Math.max(0, Math.round(zoom))));
  document.querySelectorAll("[data-zoom]").forEach((button) => {
    const active = Number(button.dataset.zoom) === Math.round(zoom) && Math.abs(zoom - Math.round(zoom)) < 0.13;
    button.setAttribute("aria-pressed", String(active));
  });
}

map.on("zoomend", updateZoomUI);
map.on("moveend", () => {
  const center = map.getCenter();
  $("map-coords").textContent = `LOCAL GRID  ${Math.round(center.lng * 32)} / ${Math.round(center.lat * 32)}`;
});
baseTiles.on("tileerror", () => {
  $("tile-status").textContent = "KARTENKACHEL FEHLER · Verbindung oder Quelldaten prüfen";
  $("tile-status").classList.add("is-warning");
});
baseTiles.on("load", () => {
  $("tile-status").textContent = "KARTENKACHELN GELADEN · GTADB COMMUNITY MAP";
  $("tile-status").classList.remove("is-warning");
});

$("zoom-in").addEventListener("click", () => map.setZoom(Math.min(7.5, map.getZoom() + 0.5)));
$("zoom-out").addEventListener("click", () => map.setZoom(Math.max(0, map.getZoom() - 0.5)));
$("zoom-home").addEventListener("click", () => map.fitBounds(bounds, { animate: true, padding: [12, 12] }));
$("zoom-range").addEventListener("input", (event) => map.setZoom(Number(event.target.value)));
document.querySelectorAll("[data-zoom]").forEach((button) => {
  button.addEventListener("click", () => map.setZoom(Number(button.dataset.zoom)));
});
updateZoomUI();

let floridaMap;
const referencePanel = $("reference-panel");
const referenceButton = $("reference-toggle");
const referenceLocations = {
  everglades: { center: [25.32, -80.82], zoom: 10, label: "Everglades · Sumpf- und Feuchtgebiete" },
  keys: { center: [24.78, -80.92], zoom: 9, label: "Florida Keys · Inselketten und Flachwasser" },
  miami: { center: [25.77, -80.19], zoom: 11, label: "Miami · urbane Küstenstruktur" }
};

function openFloridaReference() {
  referencePanel.hidden = false;
  referenceButton.setAttribute("aria-expanded", "true");
  if (!floridaMap) {
    floridaMap = L.map("florida-map", {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView(referenceLocations.everglades.center, referenceLocations.everglades.zoom);
    const imagery = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 19,
        attribution: "Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community"
      }
    ).addTo(floridaMap);
    imagery.on("tileerror", () => {
      $("florida-status").textContent = "Satellitenreferenz derzeit nicht erreichbar.";
    });
    setTimeout(() => floridaMap.invalidateSize(), 80);
  } else {
    setTimeout(() => floridaMap.invalidateSize(), 80);
  }
}

referenceButton.addEventListener("click", () => {
  if (referencePanel.hidden) {
    openFloridaReference();
  } else {
    referencePanel.hidden = true;
    referenceButton.setAttribute("aria-expanded", "false");
  }
});
$("reference-close").addEventListener("click", () => {
  referencePanel.hidden = true;
  referenceButton.setAttribute("aria-expanded", "false");
});
document.querySelectorAll("[data-reference]").forEach((button) => {
  button.addEventListener("click", () => {
    const place = referenceLocations[button.dataset.reference];
    if (!place || !floridaMap) return;
    floridaMap.setView(place.center, place.zoom);
    $("florida-caption").textContent = place.label;
    document.querySelectorAll("[data-reference]").forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
  });
});
