"use client";

import React from "react";
import * as THREE from "three";

interface PlantProps {
  position: [number, number, number];
  scale?: number;
}

function PottedPlant({ position, scale = 1 }: PlantProps) {
  const potRadius = 0.32 * scale;
  const potHeight = 0.75 * scale;

  return (
    <group position={position}>
      {/* 1. MINIMALIST FLUTED CERAMIC / TERRAZZO POT */}
      {/* Base Plinth */}
      <mesh position={[0, 0.05 * scale, 0]} receiveShadow castShadow>
        <cylinderGeometry
          args={[potRadius * 0.9, potRadius * 0.95, 0.1 * scale, 24]}
        />
        <meshStandardMaterial color="#1a1c20" roughness={0.5} metalness={0.2} />
      </mesh>

      {/* Main Pot Body */}
      <mesh position={[0, (potHeight / 2) + 0.05 * scale, 0]} receiveShadow castShadow>
        <cylinderGeometry
          args={[potRadius, potRadius * 0.82, potHeight, 32]}
        />
        <meshStandardMaterial
          color="#f0ede6"
          roughness={0.85}
          metalness={0.05}
        />
      </mesh>

      {/* Brushed Brass Collar Rim */}
      <mesh position={[0, potHeight + 0.05 * scale, 0]} receiveShadow>
        <cylinderGeometry
          args={[potRadius * 1.03, potRadius, 0.04 * scale, 32]}
        />
        <meshStandardMaterial
          color="#c5a880"
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* Dark Soil Bed */}
      <mesh position={[0, potHeight + 0.03 * scale, 0]} receiveShadow>
        <cylinderGeometry
          args={[potRadius * 0.96, potRadius * 0.96, 0.02 * scale, 24]}
        />
        <meshStandardMaterial color="#1f1a16" roughness={0.95} />
      </mesh>

      {/* 2. SCULPTURAL BOTANICAL STEMS & FOLIAGE */}
      {/* Main Trunk Stem */}
      <mesh position={[0, (potHeight + 0.5 * scale), 0]} castShadow>
        <cylinderGeometry
          args={[0.025 * scale, 0.04 * scale, 1.0 * scale, 12]}
        />
        <meshStandardMaterial color="#3b3228" roughness={0.9} />
      </mesh>

      {/* Architectural Leaf Clusters (Ficus Lyrata / Minimalist Gallery Fig) */}
      <group position={[0, potHeight + 0.7 * scale, 0]}>
        {/* Tier 1 Leaves */}
        <mesh
          position={[0.22 * scale, 0.1 * scale, 0.1 * scale]}
          rotation={[0.3, 0.4, -0.4]}
          castShadow
        >
          <sphereGeometry args={[0.22 * scale, 12, 12]} />
          <meshStandardMaterial color="#2d3d2c" roughness={0.6} />
        </mesh>
        <mesh
          position={[-0.2 * scale, 0.15 * scale, -0.12 * scale]}
          rotation={[-0.4, 0.8, 0.5]}
          castShadow
        >
          <sphereGeometry args={[0.24 * scale, 12, 12]} />
          <meshStandardMaterial color="#253324" roughness={0.6} />
        </mesh>

        {/* Tier 2 Leaves */}
        <mesh
          position={[0.1 * scale, 0.45 * scale, -0.22 * scale]}
          rotation={[-0.5, -0.3, 0.3]}
          castShadow
        >
          <sphereGeometry args={[0.26 * scale, 12, 12]} />
          <meshStandardMaterial color="#324431" roughness={0.55} />
        </mesh>
        <mesh
          position={[-0.15 * scale, 0.5 * scale, 0.18 * scale]}
          rotation={[0.4, -0.6, -0.3]}
          castShadow
        >
          <sphereGeometry args={[0.25 * scale, 12, 12]} />
          <meshStandardMaterial color="#283827" roughness={0.6} />
        </mesh>

        {/* Top Canopy Crown */}
        <mesh
          position={[0, 0.75 * scale, 0]}
          rotation={[0.1, 0.2, 0]}
          castShadow
        >
          <sphereGeometry args={[0.32 * scale, 16, 16]} />
          <meshStandardMaterial color="#384c37" roughness={0.5} />
        </mesh>
      </group>

      {/* Subtle Warm Floor Uplight */}
      <pointLight
        position={[0, 0.2 * scale, potRadius * 1.5]}
        color="#fff1dd"
        intensity={0.6}
        distance={2.5}
      />
    </group>
  );
}

export function GalleryPlants() {
  return (
    <group name="GalleryPlants">
      {/* 1. Entrance Foyer Corner Planters */}
      <PottedPlant position={[-5.1, 0, 21.0]} scale={1.1} />
      <PottedPlant position={[5.1, 0, 21.0]} scale={1.1} />

      {/* 2. Portal Transition Columns Planters */}
      <PottedPlant position={[-5.3, 0, -6.1]} scale={1.05} />
      <PottedPlant position={[5.3, 0, -6.1]} scale={1.05} />

      {/* 3. Centerpiece Pavilion Flanking Planters */}
      <PottedPlant position={[-8.8, 0, -19.8]} scale={1.2} />
      <PottedPlant position={[8.8, 0, -19.8]} scale={1.2} />
    </group>
  );
}

