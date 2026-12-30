import { getZoomStage, nativeMapBounds, validateTileManifest, resolvePoiSprite, worldToMapPoint, mapToWorldPoint, tileTemplate } from "./map-core.js";
import { MAP_FEATURES } from "./data/map-features.js";
import { mapEvidence, MAP_EVIDENCE_LOCATIONS } from "./data/map-evidence.js";
import { WORLD_TIME_EVIDENCE } from "./data/world-time-evidence.js";
import { CELESTIAL_EVIDENCE } from "./data/celestial-evidence.js";
import FALLBACK_TILE_MANIFEST from "./data/map-tile-manifest.json" with { type: "json" };
import iconCatalog from "./data/map-icon-catalog.json" with { type: "json" };

const $ = (id) => document.getElementById(id);
const MAP_TILE_MANIFEST = await fetch("./work/gta6-map/manifest.json", { cache: "no-store" })
  .then((response) => response.ok ? response.json() : FALLBACK_TILE_MANIFEST)
  .catch(() => FALLBACK_TILE_MANIFEST);
const hasMapSource = validateTileManifest(MAP_TILE_MANIFEST) && MAP_TILE_MANIFEST.status === "ready";
$("map-source-empty").hidden = hasMapSource;
const maxNativeZoom = hasMapSource ? MAP_TILE_MANIFEST.maxZoom : 0;
const boundsData = nativeMapBounds(MAP_TILE_MANIFEST);
const bounds = boundsData ? L.latLngBounds([boundsData.south, boundsData.west], [boundsData.north, boundsData.east]) : null;
const toMapPoint = (point) => worldToMapPoint(point, MAP_TILE_MANIFEST);

const map = L.map("leonida-map", {
  crs: L.CRS.Simple, minZoom: 0, maxZoom: maxNativeZoom,
  zoomSnap: 1, zoomDelta: 1, wheelPxPerZoomLevel: 80,
  zoomControl: false, attributionControl: false, preferCanvas: true,
  zoomAnimation: true, zoomAnimationThreshold: 4
});

let baseTiles = null;
const rasterLayers = new Map();
if (hasMapSource) {
  const terrainLayer = MAP_TILE_MANIFEST.layers.find((layer) => layer.name === "terrain");
  const tileOptions = (layer) => ({
    tileSize: 256, minZoom: layer.minZoom ?? 0, maxNativeZoom: layer.maxNativeZoom,
    maxZoom: maxNativeZoom, noWrap: true, bounds, keepBuffer: 3, updateWhenZooming: false
  });
  baseTiles = L.tileLayer(tileTemplate(MAP_TILE_MANIFEST.tileBaseUrl, "terrain"), tileOptions(terrainLayer)).addTo(map);
  for (const layer of MAP_TILE_MANIFEST.layers) {
    if (layer.name === "terrain") continue;
    rasterLayers.set(layer.name, L.tileLayer(tileTemplate(MAP_TILE_MANIFEST.tileBaseUrl, layer.name), { ...tileOptions(layer), opacity: layer.name === "aerial" ? 0.98 : 0.82 }));
  }
  map.fitBounds(bounds, { animate: false, padding: [12, 12] });
  map.setMaxBounds(L.latLngBounds(
    [boundsData.south - boundsData.east * 0.15, -boundsData.east * 0.15],
    [boundsData.north + boundsData.east * 0.15, boundsData.east * 1.15]
  ));
} else {
  map.setView([0, 0], 0);
  $("tile-status").textContent = "SIXNG-KARTENQUELLE FEHLT · EIGENE SPIELWELTDATEN IMPORTIEREN";
  $("tile-status").classList.add("is-warning");
  $("zoom-range").disabled = true;
  $("zoom-in").disabled = true;
  $("zoom-out").disabled = true;
  $("zoom-home").disabled = true;
}
document.querySelectorAll("[data-raster-layer]").forEach((control) => {
  const layer = rasterLayers.get(control.dataset.rasterLayer);
  control.disabled = !layer;
  if (!layer) return;
  if (control.checked) layer.addTo(map);
  control.addEventListener("change", () => {
    if (control.checked) layer.addTo(map);
    else map.removeLayer(layer);
  });
});

function updateZoomUI() {
  const zoom = map.getZoom();
  const stage = getZoomStage(zoom, MAP_TILE_MANIFEST);
  $("zoom-stage").textContent = stage.label;
  $("zoom-detail").textContent = stage.detail;
  $("zoom-value").textContent = hasMapSource ? String(zoom) : "—";
  $("zoom-range").max = String(maxNativeZoom);
  $("zoom-range").step = "1";
  $("zoom-range").value = String(zoom);
  $("zoom-quality").textContent = hasMapSource ? "SIXNG · EIGENE SPIELDATEN · NATIVE RASTERSTUFEN" : "KEINE KACHELN · KEIN UPSCALING";
  $("zoom-quality").classList.toggle("is-upscaled", !hasMapSource);
  document.querySelectorAll("[data-zoom]").forEach((button) => {
    const target = Number(button.dataset.zoom);
    button.disabled = !hasMapSource || target > maxNativeZoom;
    button.setAttribute("aria-pressed", String(target === zoom));
  });
}
map.on("zoomend", updateZoomUI);
map.on("moveend", () => {
  const world = hasMapSource ? mapToWorldPoint(map.getCenter(), MAP_TILE_MANIFEST) : null;
  $("map-coords").textContent = world
    ? `RAGE WORLD  X ${world.x.toFixed(0)} · Y ${world.y.toFixed(0)} M`
    : "RAGE WORLD · NICHT VERFÜGBAR";
});
if (baseTiles) {
  baseTiles.on("tileerror", () => {
    $("tile-status").textContent = "LOKALE SIXNG-KACHEL FEHLT · IMPORT UND TILE-ORDNER PRÜFEN";
    $("tile-status").classList.add("is-warning");
  });
  baseTiles.on("load", () => {
    $("tile-status").textContent = `SIXNG SPIELWELT · ${MAP_TILE_MANIFEST.width} × ${MAP_TILE_MANIFEST.height} PIXEL · ${MAP_TILE_MANIFEST.maxZoom + 1} STUFEN · ${MAP_TILE_MANIFEST.world.cellMeters} M/PIXEL`;
    $("tile-status").classList.remove("is-warning");
  });
}
$("zoom-in").addEventListener("click", () => hasMapSource && map.setZoom(Math.min(maxNativeZoom, map.getZoom() + 1)));
$("zoom-out").addEventListener("click", () => hasMapSource && map.setZoom(Math.max(0, map.getZoom() - 1)));
$("zoom-home").addEventListener("click", () => hasMapSource && map.fitBounds(bounds, { animate: false, padding: [12, 12] }));
$("zoom-range").addEventListener("input", (event) => hasMapSource && map.setZoom(Number(event.target.value)));
document.querySelectorAll("[data-zoom]").forEach((button) => button.addEventListener("click", () => hasMapSource && map.setZoom(Number(button.dataset.zoom))));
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

const poiLayer = L.layerGroup();
const routeLayer = L.layerGroup();
const zoneLayer = L.layerGroup();
const evidenceLayer = L.layerGroup();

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
if (hasMapSource) {
for (const poi of MAP_FEATURES.pois) {
  const icon = createPoiIcon(poi);
  if (!icon) {
    unmappedPoiCount += 1;
    continue;
  }
  L.marker(toMapPoint(poi), {
    icon,
    keyboard: true,
    title: poi.name
  }).bindPopup(popupNode(poi.name, poi.category, poi.source, poi.status)).addTo(poiLayer);
}

for (const route of MAP_FEATURES.npcRoutes) {
  const coordinates = route.points.map(toMapPoint);
  L.polyline(coordinates, {
    color: route.status === "observed" ? "#5be3db" : "#9b7bff",
    weight: 4,
    opacity: 0.9,
    dashArray: route.status === "hypothesis" ? "5 8" : null
  }).bindPopup(popupNode(route.name, `NPC: ${route.npc} · ${route.points.length} Wegpunkte`, route.source, route.status)).addTo(routeLayer);
  route.points.forEach((point, index) => {
    L.circleMarker(toMapPoint(point), {
      radius: 4,
      color: "#090a1b",
      fillColor: "#5be3db",
      fillOpacity: 1,
      weight: 1
    }).bindPopup(popupNode(`Wegpunkt ${index + 1}`, `${route.npc} · ${route.name}`, route.source, route.status)).addTo(routeLayer);
  });
}

for (const zone of MAP_FEATURES.npcZones) {
  L.polygon(zone.polygon.map(toMapPoint), {
    color: zone.status === "observed" ? "#5be3db" : "#9b7bff",
    fillColor: zone.status === "observed" ? "#5be3db" : "#9b7bff",
    fillOpacity: 0.12,
    weight: 2,
    dashArray: zone.status === "hypothesis" ? "5 8" : null
  }).bindPopup(popupNode(zone.name, `NPC-Bereich: ${zone.npc}`, zone.source, zone.status)).addTo(zoneLayer);
}
}

const featureCounts = {
  pois: MAP_FEATURES.pois.length,
  routes: MAP_FEATURES.npcRoutes.length,
  zones: MAP_FEATURES.npcZones.length
};
$("feature-counts").textContent = `${featureCounts.pois - unmappedPoiCount} SPRITE-POIs · ${featureCounts.routes} NPC-ROUTEN · ${featureCounts.zones} BEREICHE${unmappedPoiCount ? ` · ${unmappedPoiCount} OHNE ORIGINAL-BLIP AUSGEBLENDET` : ""}`;

const evidenceLocations = hasMapSource ? mapEvidence.filter((item) => MAP_EVIDENCE_LOCATIONS[item.id]) : [];
for (const item of evidenceLocations) {
  const location = MAP_EVIDENCE_LOCATIONS[item.id];
  L.circleMarker(toMapPoint(location), {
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
    if (pin && hasMapSource) {
      const jump = document.createElement("button");
      jump.type = "button";
      jump.className = "evidence-jump";
      jump.textContent = "POSITION AUF KARTE ZENTRIEREN";
      jump.addEventListener("click", () => map.setView(toMapPoint(pin), Math.min(maxNativeZoom, map.getMaxZoom())));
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
  const mapped = hasMapSource ? entries.find((item) => MAP_EVIDENCE_LOCATIONS[item.id]) : null;
  if (mapped) {
    const pin = MAP_EVIDENCE_LOCATIONS[mapped.id];
    map.setView(toMapPoint(pin), Math.min(maxNativeZoom, map.getMaxZoom()));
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
