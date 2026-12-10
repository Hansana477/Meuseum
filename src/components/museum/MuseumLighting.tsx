"use client";

import React, { useRef } from "react";
import * as THREE from "three";

export function MuseumLighting() {
  const dirLightRef = useRef<THREE.DirectionalLight>(null);

  return (
    <group name="MuseumLighting">
      {/* Soft warm ambient lighting for gallery atmosphere */}
      <ambientLight color="#fff7ee" intensity={0.5} />

      {/* Hemisphere lighting mimicking architectural ceiling bounce & floor reflection */}
      <hemisphereLight
        color="#faf8f5"
        groundColor="#d6cec2"
        intensity={0.65}
      />

      {/* Subtle main skylight directional light */}
      <directionalLight
        ref={dirLightRef}
        position={[0, 15, 0]}
        intensity={0.6}
        color="#fff9f0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={25}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={24}
        shadow-camera-bottom={-24}
        shadow-bias={-0.0001}
      />

      {/* --- EXHIBITION SPOTLIGHTS --- */}

      {/* 1. Entrance Foyer Dedication Spotlight (pointing towards South/East entrance wall) */}
      <spotLight
        position={[0, 5.5, 18]}
        target-position={[0, 2.0, 21.5]}
        color="#ffeed8"
        intensity={2.8}
        angle={Math.PI / 4}
        penumbra={0.7}
        distance={12}
      />

      {/* 2. Main Gallery West Wall Spotlights */}
      <spotLight
        position={[-8, 5.4, 6]}
        target-position={[-12.8, 2.2, 6]}
        color="#fff0df"
        intensity={2.4}
        angle={Math.PI / 5}
        penumbra={0.8}
        distance={10}
      />
      <spotLight
        position={[-8, 5.4, 0]}
        target-position={[-12.8, 2.2, 0]}
        color="#fff0df"
        intensity={2.4}
        angle={Math.PI / 5}
        penumbra={0.8}
        distance={10}
      />

      {/* 3. Main Gallery East Wall Spotlights */}
      <spotLight
        position={[8, 5.4, 6]}
        target-position={[12.8, 2.2, 6]}
        color="#fff0df"
        intensity={2.4}
        angle={Math.PI / 5}
        penumbra={0.8}
        distance={10}
      />
      <spotLight
        position={[8, 5.4, 0]}
        target-position={[12.8, 2.2, 0]}
        color="#fff0df"
        intensity={2.4}
        angle={Math.PI / 5}
        penumbra={0.8}
        distance={10}
      />

      {/* 4. Central Partition Wall Spotlights */}
      {/* West Partition */}
      <spotLight
        position={[-2.5, 5.4, 2.5]}
        target-position={[-4.5, 2.2, 2.5]}
        color="#fffaee"
        intensity={2.0}
        angle={Math.PI / 5}
        penumbra={0.7}
        distance={8}
      />
      {/* East Partition */}
      <spotLight
        position={[2.5, 5.4, 2.5]}
        target-position={[4.5, 2.2, 2.5]}
        color="#fffaee"
        intensity={2.0}
        angle={Math.PI / 5}
        penumbra={0.7}
        distance={8}
      />

      {/* 5. Centerpiece Pavilion Grand Feature Spotlights */}
      <spotLight
        position={[0, 5.6, -15]}
        target-position={[0, 2.4, -20.8]}
        color="#fff3e0"
        intensity={3.5}
        angle={Math.PI / 4}
        penumbra={0.6}
        distance={14}
        castShadow
      />
      <spotLight
        position={[-3.5, 5.4, -16]}
        target-position={[-2.5, 2.2, -20.8]}
        color="#ffe8cc"
        intensity={2.5}
        angle={Math.PI / 5}
        penumbra={0.8}
        distance={12}
      />
      <spotLight
        position={[3.5, 5.4, -16]}
        target-position={[2.5, 2.2, -20.8]}
        color="#ffe8cc"
        intensity={2.5}
        angle={Math.PI / 5}
        penumbra={0.8}
        distance={12}
      />
    </group>
  );
}

