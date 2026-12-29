import { MAP_TILE_BOUNDS, getZoomStage, formatTileUrl, isTileInBounds } from "./map-core.js";
import { MAP_FEATURES } from "./data/map-features.js";

const $ = (id) => document.getElementById(id);
const bounds = L.latLngBounds(
  [MAP_TILE_BOUNDS.south, MAP_TILE_BOUNDS.west],
  [MAP_TILE_BOUNDS.north, MAP_TILE_BOUNDS.east]
);

const map = L.map("leonida-map", {
  crs: L.CRS.Simple,
  minZoom: 0,
  maxZoom: 25,
  zoomSnap: 1,
  zoomDelta: 1,
  zoomControl: false,
  attributionControl: false,
  preferCanvas: true,
  zoomAnimation: false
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
  maxZoom: 25,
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
  $("zoom-value").textContent = String(zoom);
  $("zoom-range").value = String(zoom);
  $("zoom-quality").textContent = zoom <= 6
    ? "NATIVE TILE-DATEN"
    : "UPSCALE · KEINE NEUEN PIXELDATEN";
  $("zoom-quality").classList.toggle("is-upscaled", zoom > 6);
  document.querySelectorAll("[data-zoom]").forEach((button) => {
    const active = Number(button.dataset.zoom) === zoom;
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

$("zoom-in").addEventListener("click", () => map.setZoom(Math.min(25, map.getZoom() + 1)));
$("zoom-out").addEventListener("click", () => map.setZoom(Math.max(0, map.getZoom() - 1)));
$("zoom-home").addEventListener("click", () => map.fitBounds(bounds, { animate: false, padding: [12, 12] }));
$("zoom-range").addEventListener("input", (event) => map.setZoom(Number(event.target.value)));
document.querySelectorAll("[data-zoom]").forEach((button) => {
  button.addEventListener("click", () => map.setZoom(Number(button.dataset.zoom)));
});
updateZoomUI();

function popupNode(title, detail, source, status) {
  const wrapper = document.createElement("div");
  const heading = document.createElement("strong");
  heading.textContent = title;
  const body = document.createElement("div");
  body.textContent = detail;
  const evidence = document.createElement("small");
  evidence.textContent = `${status.toUpperCase()} · Quelle: ${source}`;
  wrapper.append(heading, body, evidence);
  return wrapper;
}

const poiLayer = L.layerGroup().addTo(map);
const routeLayer = L.layerGroup().addTo(map);
const zoneLayer = L.layerGroup().addTo(map);

for (const poi of MAP_FEATURES.pois) {
  L.circleMarker([poi.y, poi.x], {
    radius: 7,
    color: poi.status === "confirmed" ? "#ff5e9c" : "#ffbf7c",
    fillColor: poi.status === "confirmed" ? "#ff5e9c" : "#ffbf7c",
    fillOpacity: 0.9,
    weight: 2
  }).bindPopup(popupNode(poi.name, poi.category, poi.source, poi.status)).addTo(poiLayer);
}

for (const route of MAP_FEATURES.npcRoutes) {
  const coordinates = route.points.map((point) => [point.y, point.x]);
  L.polyline(coordinates, {
    color: route.status === "observed" ? "#5be3db" : "#9b7bff",
    weight: 4,
    opacity: 0.9,
    dashArray: route.status === "hypothesis" ? "5 8" : null
  }).bindPopup(popupNode(route.name, `NPC: ${route.npc} · ${route.points.length} Wegpunkte`, route.source, route.status)).addTo(routeLayer);
  route.points.forEach((point, index) => {
    L.circleMarker([point.y, point.x], {
      radius: 4,
      color: "#090a1b",
      fillColor: "#5be3db",
      fillOpacity: 1,
      weight: 1
    }).bindPopup(popupNode(`Wegpunkt ${index + 1}`, `${route.npc} · ${route.name}`, route.source, route.status)).addTo(routeLayer);
  });
}

for (const zone of MAP_FEATURES.npcZones) {
  L.polygon(zone.polygon.map((point) => [point.y, point.x]), {
    color: zone.status === "observed" ? "#5be3db" : "#9b7bff",
    fillColor: zone.status === "observed" ? "#5be3db" : "#9b7bff",
    fillOpacity: 0.12,
    weight: 2,
    dashArray: zone.status === "hypothesis" ? "5 8" : null
  }).bindPopup(popupNode(zone.name, `NPC-Bereich: ${zone.npc}`, zone.source, zone.status)).addTo(zoneLayer);
}

const featureCounts = {
  pois: MAP_FEATURES.pois.length,
  routes: MAP_FEATURES.npcRoutes.length,
  zones: MAP_FEATURES.npcZones.length
};
$("feature-counts").textContent = `${featureCounts.pois} POIs · ${featureCounts.routes} NPC-ROUTEN · ${featureCounts.zones} BEREICHE`;
document.querySelectorAll("[data-layer-toggle]").forEach((control) => {
  control.addEventListener("change", () => {
    const layer = ({ pois: poiLayer, routes: routeLayer, zones: zoneLayer })[control.dataset.layerToggle];
    if (!layer) return;
    if (control.checked) layer.addTo(map);
    else map.removeLayer(layer);
  });
});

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
  if (referencePanel.hidden) openFloridaReference();
  else {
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
