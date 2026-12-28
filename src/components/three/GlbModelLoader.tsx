"use client";

import { Suspense, useEffect, useState } from "react";
import { useGLTF } from "@react-three/drei";
import type { SceneModelId } from "@/lib/models";
import { SCENE_MODELS } from "@/lib/models";

interface GlbAssetProps {
  glbPath: string;
  scale?: number;
}

function GlbAsset({ glbPath, scale = 1 }: GlbAssetProps) {
  const { scene } = useGLTF(glbPath);
  return <primitive object={scene} scale={scale} />;
}

interface GlbModelLoaderProps {
  modelId: SceneModelId;
  assetPath?: string;
  scale?: number;
  placeholder: React.ReactNode;
}

/**
 * Checks whether a Blender GLB asset exists in /public/models/ before mounting
 * useGLTF, preventing 404/network errors during Phase 1 while keeping the
 * exact Phase 2+ GLB pipeline ready to drop in.
 */
export function GlbModelLoader({
  modelId,
  assetPath,
  scale = 1,
  placeholder,
}: GlbModelLoaderProps) {
  const spec = SCENE_MODELS[modelId];
  const glbPath = assetPath ?? spec.glbPath;
  const [hasGlb, setHasGlb] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(glbPath, { method: "HEAD" })
      .then((res) => {
        if (active && res.ok) {
          setHasGlb(true);
        }
      })
      .catch(() => {
        // Asset not yet added; keep lightweight procedural placeholder
      });

    return () => {
      active = false;
    };
  }, [glbPath]);

  if (!hasGlb) {
    return <>{placeholder}</>;
  }

  return (
    <Suspense fallback={placeholder}>
      <GlbAsset glbPath={glbPath} scale={scale} />
    </Suspense>
  );
}
