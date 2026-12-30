import { validateMapFeatureCollection } from "../map-core.js";

/**
 * Coordinates use RAGE world-space metres (Z-up):
 * x increases east, y increases north. The map adapter handles the north-up transform.
 * Every item must carry a traceable source and an evidence status.
 *
 * NPC route points are ordered in time/direction. Add timestamps,
 * action labels and mission/condition metadata when evidence exists.
 */
export const MAP_FEATURES = Object.freeze({
  pois: [],
  npcRoutes: [],
  npcZones: []
});

if (!validateMapFeatureCollection(MAP_FEATURES)) {
  throw new Error("Invalid Leonida map feature dataset.");
}
