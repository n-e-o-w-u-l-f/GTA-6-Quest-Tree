import { getDaylightProfile } from "./data/daylight-cycle.js";

const target = document.getElementById("daylight-model");
if (target) {
  const milestones = [
    ["2026-12-22", "22. DEZEMBER · VOR DEM ANKER"],
    ["2026-12-23", "23. DEZEMBER · TAG = NACHT"],
    ["2026-12-24", "24. DEZEMBER · TAGE WERDEN LÄNGER"],
    ["2027-06-21", "21. JUNI · MODELLIERTER SOMMERHÖCHSTSTAND"]
  ];

  const heading = document.createElement("strong");
  heading.textContent = "TAGESLICHT / DUNKELHEIT";
  const note = document.createElement("p");
  note.textContent = "Arbeitsmodell nach der festgelegten 23.-Dezember-Regel. Der Sommerhöchstwert von 13,5 Stunden ist ein einstellbarer Modellwert, kein bestätigter Rockstar-Messwert.";
  const table = document.createElement("table");
  const head = document.createElement("tr");
  for (const label of ["DATUM", "HELL", "DUNKEL"]) {
    const cell = document.createElement("th");
    cell.textContent = label;
    head.append(cell);
  }
  table.append(head);

  for (const [date, label] of milestones) {
    const profile = getDaylightProfile(date);
    const row = document.createElement("tr");
    const dateCell = document.createElement("td");
    dateCell.textContent = label;
    const lightCell = document.createElement("td");
    lightCell.textContent = profile.daylightHours.toFixed(2) + " h";
    const darkCell = document.createElement("td");
    darkCell.textContent = profile.darknessHours.toFixed(2) + " h";
    row.append(dateCell, lightCell, darkCell);
    table.append(row);
  }

  const auditLink = document.createElement("a");
  auditLink.href = "./SCRIPT-DATABASE-AUDIT.md";
  auditLink.textContent = "GTA-VI-SCRIPT-DATENBANK-AUDIT ÖFFNEN ↗";
  auditLink.target = "_blank";
  auditLink.rel = "noopener";

  const status = document.createElement("small");
  status.textContent = "STATUS: BENUTZERDEFINIERTE HYPOTHESE · NOCH NICHT AUS SCRIPT-DATEN BESTÄTIGT";
  target.replaceChildren(heading, note, table, status, auditLink);
}
