"use client";
import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { MANUFACTURING_STAGES } from "@/data/blackpearl";
import { PROCESS_STAGE_PHOTOS } from "@/data/photos";
import { PROCESS_STAGE_MODELS, SCENE_MODEL_LIST } from "@/lib/models";
import { GlbModelLoader } from "./GlbModelLoader";

export function ProcessStageViewer() {
  const [stage, setStage] = useState(0);
  const sceneId =
    stage < 3
      ? "collection-yard"
      : stage < 5
        ? "carbonization-furnace"
        : stage < 7
          ? "manufacturing-factory"
          : "distribution-warehouse";
  const scene = SCENE_MODEL_LIST.find((item) => item.id === sceneId)!;
  const stageModel = PROCESS_STAGE_MODELS[stage];

  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
      <div className="relative min-h-[380px] bg-transparent">
        <div className="absolute left-0 top-0 z-10 text-xs font-medium text-palm">
          STAGE {MANUFACTURING_STAGES[stage].step} /{" "}
          {MANUFACTURING_STAGES[stage].title}
        </div>
        <div className="h-[380px]">
          <Canvas
            camera={{ position: scene.cameraPosition, fov: 42 }}
            dpr={[1, 1.5]}
            gl={{ alpha: true }}
          >
            <ambientLight intensity={0.8} color="#fff8ee" />
            <directionalLight
              position={[4, 5, 3]}
              intensity={2}
              color="#fff2df"
              castShadow
            />
            <GlbModelLoader
              key={stageModel.glbPath}
              modelId={sceneId}
              assetPath={stageModel.glbPath}
              placeholder={
                <mesh>
                  <icosahedronGeometry args={[0.5, 1]} />
                  <meshStandardMaterial
                    color="#211d19"
                    roughness={0.95}
                    flatShading
                  />
                </mesh>
              }
            />
            <OrbitControls enablePan={false} />
          </Canvas>
        </div>
      </div>

      <div className="bg-obsidian p-6 sm:p-8">
        <div className="mb-6 overflow-hidden border border-hairline bg-charcoal">
          <img
            src={PROCESS_STAGE_PHOTOS[stage]}
            alt={MANUFACTURING_STAGES[stage].title}
            className="h-44 w-full object-cover"
          />
        </div>
        <p className="font-mono text-xs text-copper">
          STAGE {MANUFACTURING_STAGES[stage].step} / 08
        </p>
        <h3 className="mt-3 font-display text-2xl text-ivory">
          {MANUFACTURING_STAGES[stage].title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-ivory-muted">
          {MANUFACTURING_STAGES[stage].description}
        </p>
        <p className="mt-6 border-t border-hairline pt-5 text-xs text-ash">
          Dedicated Blender model: {stageModel.glbPath}
        </p>
        <div className="mt-8 grid grid-cols-4 gap-2">
          {MANUFACTURING_STAGES.map((item, index) => (
            <button
              key={item.step}
              onClick={() => setStage(index)}
              aria-label={`View ${item.title}`}
              className={`border px-2 py-3 font-mono text-xs ${
                index === stage
                  ? "border-copper bg-copper/10 text-copper-bright"
                  : "border-hairline text-ash hover:border-copper"
              }`}
            >
              {item.step}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
