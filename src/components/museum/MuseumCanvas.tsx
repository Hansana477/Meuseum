"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { MuseumScene } from "./MuseumScene";
import { MUSEUM_CONFIG } from "@/lib/constants";

export function MuseumCanvas() {
  return (
    <div className="fixed inset-0 w-full h-full bg-[#0d0f12] overflow-hidden select-none">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{
          fov: 60,
          near: 0.1,
          far: 100,
          position: MUSEUM_CONFIG.spawnPosition,
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <MuseumScene />
        </Suspense>
      </Canvas>
    </div>
  );
}

