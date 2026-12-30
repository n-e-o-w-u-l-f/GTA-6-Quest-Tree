// Map-facing index of every optional dialogue / event unlock condition.
// The records are derived from the Quest Tree's normalized evidence index.
// Coordinates are only added to MAP_EVIDENCE_LOCATIONS after verification.
import { dialogueEvidence } from "./dialogue-index.js";

export const MAP_EVIDENCE_LOCATIONS = Object.freeze({
  // "evidence-id::condition-index": { x: -1234, y: 5678, label: "Verified location", source: "..." } (RAGE world metres)
});

export const mapEvidence = Object.freeze(dialogueEvidence.flatMap((evidence) =>
  (evidence.conditions || []).map((condition, index) => ({
    id: `${evidence.id}::${index}`,
    evidenceId: evidence.id,
    title: evidence.title,
    missionName: evidence.missionName,
    kind: evidence.kind,
    evidenceStatus: evidence.evidenceStatus || "UNKNOWN",
    condition,
    conditionIndex: index,
    conditionGroups: evidence.conditionGroups || [],
    availability: evidence.availability || {},
    sourceUrl: evidence.sourceUrl || "",
    sourceArchive: evidence.sourceArchive || "",
    summary: evidence.summary || "",
    locationName: condition.type === "location" ? condition.value : (evidence.availability?.startLocation || evidence.availability?.location || "")
  }))
));
