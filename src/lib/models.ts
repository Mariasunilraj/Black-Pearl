/**
 * BLACKPEARL CARBON — Blender 3D Asset Registry
 *
 * Prepared for Phase 2+ optimized GLB models exported from Blender.
 * All models should be Draco-compressed, under 3 MB, with 1K-2K KTX2/WebP textures
 * to maintain smooth performance on integrated GPUs (e.g. AMD Radeon 610M).
 */

export type SceneModelId =
  | "collection-yard"
  | "transportation"
  | "carbonization-furnace"
  | "manufacturing-factory"
  | "finished-charcoal"
  | "distribution-warehouse";

export type ProcessStageModelId = `process-stage-${1|2|3|4|5|6|7|8}`;

export const PROCESS_STAGE_MODELS = [1,2,3,4,5,6,7,8].map((stage) => ({
  id: `process-stage-${stage}` as ProcessStageModelId,
  glbPath: `/models/process-stage-${String(stage).padStart(2, "0")}.glb`,
}));

export interface SceneModelSpec {
  id: SceneModelId;
  title: string;
  stageLabel: string;
  glbPath: string;
  description: string;
  cameraPosition: [number, number, number];
  target: [number, number, number];
  recommendedPolyBudget: string;
}

export const SCENE_MODELS: Record<SceneModelId, SceneModelSpec> = {
  "collection-yard": {
    id: "collection-yard",
    title: "Coconut Shell Collection Yard",
    stageLabel: "SCENE 01 / PROCUREMENT",
    glbPath: "/models/collection-yard.glb",
    description:
      "Receiving bays for sorted raw coconut shells arriving from mills, copra units, and local suppliers.",
    cameraPosition: [4.2, 2.4, 4.6],
    target: [0, 0.4, 0],
    recommendedPolyBudget: "< 25k tris",
  },
  transportation: {
    id: "transportation",
    title: "Coconut Shell Transportation",
    stageLabel: "SCENE 02 / LOGISTICS",
    glbPath: "/models/transportation.glb",
    description:
      "Bulk shell haulage connecting regional collection points to the primary processing facility.",
    cameraPosition: [4.5, 2.1, 4.8],
    target: [0, 0.3, 0],
    recommendedPolyBudget: "< 25k tris",
  },
  "carbonization-furnace": {
    id: "carbonization-furnace",
    title: "Carbonization Furnace",
    stageLabel: "SCENE 03 / THERMAL CONVERSION",
    glbPath: "/models/carbonization-furnace.glb",
    description:
      "Controlled oxygen-limited thermal conversion chamber transforming dried shells into dense carbon.",
    cameraPosition: [3.8, 2.2, 4.2],
    target: [0, 0.6, 0],
    recommendedPolyBudget: "< 30k tris",
  },
  "manufacturing-factory": {
    id: "manufacturing-factory",
    title: "Manufacturing Factory",
    stageLabel: "SCENE 04 / FACILITY",
    glbPath: "/models/manufacturing-factory.glb",
    description:
      "Integrated screening, sealed cooling, grading, and industrial packaging floor.",
    cameraPosition: [5.0, 3.0, 5.2],
    target: [0, 0.4, 0],
    recommendedPolyBudget: "< 35k tris",
  },
  "finished-charcoal": {
    id: "finished-charcoal",
    title: "Finished Charcoal Showcase",
    stageLabel: "SCENE 05 / OUTPUT",
    glbPath: "/models/finished-charcoal.glb",
    description:
      "Clean, screened coconut shell charcoal prepared for industrial manufacturing and wholesale supply.",
    cameraPosition: [3.2, 1.8, 3.6],
    target: [0, 0.2, 0],
    recommendedPolyBudget: "< 20k tris",
  },
  "distribution-warehouse": {
    id: "distribution-warehouse",
    title: "Distribution Warehouse",
    stageLabel: "SCENE 06 / DISPATCH",
    glbPath: "/models/distribution-warehouse.glb",
    description:
      "Palletized storage and dispatch staging for industrial buyers, wholesalers, and distributors.",
    cameraPosition: [4.8, 2.6, 5.0],
    target: [0, 0.5, 0],
    recommendedPolyBudget: "< 30k tris",
  },
};

export const SCENE_MODEL_LIST: SceneModelSpec[] = Object.values(SCENE_MODELS);
