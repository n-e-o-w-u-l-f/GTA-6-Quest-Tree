import { MAP_TILE_BOUNDS, getZoomStage, formatTileUrl, isTileInBounds, resolvePoiSprite } from "./map-core.js";
import { MAP_FEATURES } from "./data/map-features.js";
import { mapEvidence, MAP_EVIDENCE_LOCATIONS } from "./data/map-evidence.js";
import { WORLD_TIME_EVIDENCE } from "./data/world-time-evidence.js";
import { CELESTIAL_EVIDENCE } from "./data/celestial-evidence.js";
import iconCatalog from "./data/map-icon-catalog.json" with { type: "json" };

const $ = (id) => document.getElementById(id);
const bounds = L.latLngBounds(
  [MAP_TILE_BOUNDS.south, MAP_TILE_BOUNDS.west],
  [MAP_TILE_BOUNDS.north, MAP_TILE_BOUNDS.east]
);

const map = L.map("leonida-map", {
  crs: L.CRS.Simple,
  minZoom: 0,
  maxZoom: 25,
  // Fractional zoom keeps mouse-wheel and touch gestures continuous.
  // Named detail stages remain integer levels; the map can move smoothly between them.
  zoomSnap: 0.25,
  zoomDelta: 0.5,
  wheelPxPerZoomLevel: 80,
  zoomControl: false,
  attributionControl: false,
  preferCanvas: true,
  zoomAnimation: true,
  zoomAnimationThreshold: 4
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
const evidenceLayer = L.layerGroup().addTo(map);

function createPoiIcon(poi) {
  const spriteUrl = resolvePoiSprite(poi, iconCatalog.entries);
  if (!spriteUrl) return null;

  const image = document.createElement("img");
  image.src = spriteUrl;
  image.alt = poi.name;
  image.decoding = "async";
  image.draggable = false;

  return L.divIcon({
    className: "gta-poi-icon",
    html: image,
    iconSize: [28, 28],
    iconAnchor: [14, 14]
  });
}

let unmappedPoiCount = 0;
for (const poi of MAP_FEATURES.pois) {
  const icon = createPoiIcon(poi);
  if (!icon) {
    unmappedPoiCount += 1;
    continue;
  }
  L.marker([poi.y, poi.x], {
    icon,
    keyboard: true,
    title: poi.name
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
$("feature-counts").textContent = `${featureCounts.pois - unmappedPoiCount} SPRITE-POIs · ${featureCounts.routes} NPC-ROUTEN · ${featureCounts.zones} BEREICHE${unmappedPoiCount ? ` · ${unmappedPoiCount} OHNE ORIGINAL-BLIP AUSGEBLENDET` : ""}`;

const evidenceLocations = mapEvidence.filter((item) => MAP_EVIDENCE_LOCATIONS[item.id]);
for (const item of evidenceLocations) {
  const location = MAP_EVIDENCE_LOCATIONS[item.id];
  L.circleMarker([location.y, location.x], {
    radius: 8,
    color: "#eab96b",
    fillColor: "#eab96b",
    fillOpacity: 0.95,
    weight: 2
  }).bindPopup(popupNode(item.title, item.condition.value, item.sourceUrl, item.condition.status)).addTo(evidenceLayer);
}
$("evidence-counts").textContent = `${mapEvidence.length} BEDINGUNGEN · ${evidenceLocations.length} MIT VERIFIZIERTEN KOORDINATEN`;

function openEvidenceInspector(evidenceId) {
  const entries = mapEvidence.filter((item) => item.evidenceId === evidenceId);
  if (!entries.length) return;
  const evidence = entries[0];
  const card = $("evidence-card");
  const body = $("evidence-body");
  body.replaceChildren();
  $("evidence-heading").textContent = evidence.title;
  const status = document.createElement("p");
  status.className = "evidence-status";
  status.textContent = `${evidence.evidenceStatus.replaceAll("_", " ")} · ${evidence.kind}`;
  body.append(status);
  const availability = evidence.availability || {};
  const location = availability.startLocation || availability.location || entries.find((item) => item.locationName)?.locationName;
  const locationLine = document.createElement("p");
  locationLine.className = "evidence-location";
  locationLine.textContent = location
    ? `TRIGGER-/ORTSREFERENZ: ${location}${entries.some((item) => MAP_EVIDENCE_LOCATIONS[item.id]) ? "" : " · KARTENKOORDINATEN NOCH NICHT VERIFIZIERT"}`
    : "ORT / NPC-SPAWN-POSITION: NOCH UNBEKANNT";
  body.append(locationLine);
  for (const item of entries) {
    const row = document.createElement("article");
    row.className = "evidence-condition";
    const heading = document.createElement("strong");
    heading.textContent = `${item.condition.type} · ${item.condition.status}`;
    const detail = document.createElement("p");
    detail.textContent = item.condition.value;
    row.append(heading, detail);
    const pin = MAP_EVIDENCE_LOCATIONS[item.id];
    if (pin) {
      const jump = document.createElement("button");
      jump.type = "button";
      jump.className = "evidence-jump";
      jump.textContent = "POSITION AUF KARTE ZENTRIEREN";
      jump.addEventListener("click", () => map.setView([pin.y, pin.x], Math.min(6, map.getMaxZoom())));
      row.append(jump);
    }
    body.append(row);
  }
  for (const group of evidence.conditionGroups || []) {
    const logic = document.createElement("p");
    logic.className = "evidence-logic";
    logic.textContent = `${group.operator.toUpperCase()}: ${group.conditions.join(" · ")}`;
    body.append(logic);
  }
  const summary = document.createElement("p");
  summary.className = "evidence-summary";
  summary.textContent = evidence.summary;
  body.append(summary);
  const source = document.createElement("a");
  source.href = evidence.sourceUrl || "#";
  source.target = "_blank";
  source.rel = "noopener";
  source.textContent = evidence.sourceUrl ? "QUELLENBELEG ÖFFNEN ↗" : "QUELLE NOCH NICHT VERLINKT";
  body.append(source);
  $("evidence-quest-link").href = `./quest-tree.html?evidence=${encodeURIComponent(evidenceId)}`;
  card.hidden = false;
  const mapped = entries.find((item) => MAP_EVIDENCE_LOCATIONS[item.id]);
  if (mapped) {
    const pin = MAP_EVIDENCE_LOCATIONS[mapped.id];
    map.setView([pin.y, pin.x], Math.min(6, map.getMaxZoom()));
  }
}
$("evidence-close").addEventListener("click", () => { $("evidence-card").hidden = true; });
const requestedEvidence = new URLSearchParams(window.location.search).get("evidence");
if (requestedEvidence) openEvidenceInspector(requestedEvidence);

document.querySelectorAll("[data-layer-toggle]").forEach((control) => {
  control.addEventListener("change", () => {
    const layer = ({ pois: poiLayer, routes: routeLayer, zones: zoneLayer, evidence: evidenceLayer })[control.dataset.layerToggle];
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

const timeSkyPanel = $("time-sky-panel");
const timeSkyToggle = $("time-sky-toggle");
function renderResearchList(target, records, kind) {
  const root = $(target);
  root.replaceChildren();
  for (const record of records) {
    const article = document.createElement("article");
    article.className = "time-evidence-item";
    const title = document.createElement("strong");
    title.textContent = record.title || record.id.replaceAll("-", " ");
    const status = document.createElement("small");
    status.textContent = record.status.replaceAll("_", " ");
    const finding = document.createElement("p");
    finding.textContent = record.finding;
    article.append(title, status, finding);
    if (record.note) {
      const note = document.createElement("p");
      note.className = "research-note";
      note.textContent = record.note;
      article.append(note);
    }
    if (record.openQuestions?.length) {
      const questions = document.createElement("ul");
      for (const question of record.openQuestions) {
        const li = document.createElement("li");
        li.textContent = question;
        questions.append(li);
      }
      article.append(questions);
    }
    if (record.source) {
      const source = document.createElement("a");
      source.href = record.source;
      source.target = "_blank";
      source.rel = "noopener";
      source.textContent = "SOURCE ↗";
      article.append(source);
    }
    root.append(article);
  }
}
renderResearchList("time-evidence-list", WORLD_TIME_EVIDENCE, "time");
renderResearchList("celestial-evidence-list", CELESTIAL_EVIDENCE, "celestial");
timeSkyToggle.addEventListener("click", () => {
  timeSkyPanel.hidden = !timeSkyPanel.hidden;
  timeSkyToggle.setAttribute("aria-expanded", String(!timeSkyPanel.hidden));
});
$("time-sky-close").addEventListener("click", () => {
  timeSkyPanel.hidden = true;
  timeSkyToggle.setAttribute("aria-expanded", "false");
});
