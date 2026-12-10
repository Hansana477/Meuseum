"use client";

import React, { useMemo } from "react";
import * as THREE from "three";
import { CEILING_HEIGHT } from "@/lib/constants";

// Helper component for architectural walls with automatic skirting/baseboard
interface WallMeshProps {
  position: [number, number, number];
  size: [number, number, number]; // [width, height, depth]
  wallColor?: string;
  skirtingColor?: string;
  hasSkirting?: boolean;
}

function WallMesh({
  position,
  size,
  wallColor = "#f5f4f0",
  skirtingColor = "#2c2a26",
  hasSkirting = true,
}: WallMeshProps) {
  const [w, h, d] = size;
  const skirtingH = 0.15;
  const skirtingExtra = 0.04;

  return (
    <group position={position}>
      {/* Main Wall Body */}
      <mesh position={[0, h / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial
          color={wallColor}
          roughness={0.88}
          metalness={0.02}
        />
      </mesh>

      {/* Skirting / Baseboard Trim */}
      {hasSkirting && (
        <mesh position={[0, skirtingH / 2, 0]} receiveShadow>
          <boxGeometry
            args={[
              w > d ? w : w + skirtingExtra,
              skirtingH,
              d >= w ? d : d + skirtingExtra,
            ]}
          />
          <meshStandardMaterial
            color={skirtingColor}
            roughness={0.5}
            metalness={0.3}
          />
        </mesh>
      )}
    </group>
  );
}

// Architectural Column
function Column({
  position,
  radius = 0.45,
  height = CEILING_HEIGHT,
}: {
  position: [number, number, number];
  radius?: number;
  height?: number;
}) {
  return (
    <group position={position}>
      {/* Base Plinth */}
      <mesh position={[0, 0.2, 0]} receiveShadow castShadow>
        <boxGeometry args={[radius * 2.5, 0.4, radius * 2.5]} />
        <meshStandardMaterial color="#ded9ce" roughness={0.7} metalness={0.1} />
      </mesh>
      {/* Shaft */}
      <mesh position={[0, height / 2, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[radius, radius * 1.05, height - 0.8, 32]} />
        <meshStandardMaterial color="#f2efe9" roughness={0.8} />
      </mesh>
      {/* Capital Top */}
      <mesh position={[0, height - 0.2, 0]} receiveShadow castShadow>
        <boxGeometry args={[radius * 2.5, 0.4, radius * 2.5]} />
        <meshStandardMaterial color="#ded9ce" roughness={0.7} metalness={0.1} />
      </mesh>
    </group>
  );
}

export function MuseumEnvironment() {
  // Generate procedural subtle stone tile pattern for the floor material
  const floorTexture = useMemo(() => {
    if (typeof window === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#e5e1d7";
      ctx.fillRect(0, 0, 512, 512);

      // Subtle tile seams
      ctx.strokeStyle = "rgba(0, 0, 0, 0.06)";
      ctx.lineWidth = 3;
      ctx.strokeRect(1, 1, 510, 510);

      // Subtle marble noise
      for (let i = 0; i < 400; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const r = Math.random() * 30 + 5;
        const alpha = Math.random() * 0.025;
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(12, 22);
    return texture;
  }, []);

  return (
    <group name="MuseumEnvironment">
      {/* ============================================================== */}
      {/* 1. FLOOR */}
      {/* ============================================================== */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[36, 52]} />
        <meshStandardMaterial
          color="#ece8df"
          map={floorTexture ?? undefined}
          roughness={0.28}
          metalness={0.06}
        />
      </mesh>

      {/* ============================================================== */}
      {/* 2. CEILINGS & SKYLIGHT INSETS */}
      {/* ============================================================== */}
      {/* Main Solid Ceiling */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, CEILING_HEIGHT, 0]}
        receiveShadow
      >
        <planeGeometry args={[32, 48]} />
        <meshStandardMaterial
          color="#f4f2ec"
          roughness={0.92}
        />
      </mesh>

      {/* Recessed Architectural Skylight Panels (Subtle luminous aesthetic) */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, CEILING_HEIGHT - 0.05, 3]}
      >
        <planeGeometry args={[6, 12]} />
        <meshBasicMaterial color="#ffffff" opacity={0.65} transparent />
      </mesh>
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, CEILING_HEIGHT - 0.05, -14]}
      >
        <planeGeometry args={[5, 8]} />
        <meshBasicMaterial color="#fffcf5" opacity={0.7} transparent />
      </mesh>

      {/* ============================================================== */}
      {/* 3. ENTRANCE FOYER (Z: 12 to 22, X: -6 to 6) */}
      {/* ============================================================== */}
      {/* Entrance South Wall (Back wall behind spawn at Z = 22.3) */}
      <WallMesh
        position={[0, 0, 22.3]}
        size={[13, CEILING_HEIGHT, 0.6]}
      />

      {/* Entrance West Wall (X = -6.0, Z: 12 to 22) */}
      <WallMesh
        position={[-6.0, 0, 17.0]}
        size={[0.6, CEILING_HEIGHT, 10]}
      />

      {/* Entrance East Wall (X = 6.0, Z: 12 to 22) */}
      <WallMesh
        position={[6.0, 0, 17.0]}
        size={[0.6, CEILING_HEIGHT, 10]}
      />

      {/* Entrance North Portal Walls (Z = 12.0) leaving a 6m archway opening from x=-3 to +3 */}
      {/* Left wing of portal */}
      <WallMesh
        position={[-8.0, 0, 12.0]}
        size={[10.5, CEILING_HEIGHT, 0.6]}
      />
      {/* Right wing of portal */}
      <WallMesh
        position={[8.0, 0, 12.0]}
        size={[10.5, CEILING_HEIGHT, 0.6]}
      />
      {/* Archway header beam above entrance doorway */}
      <mesh position={[0, CEILING_HEIGHT - 0.5, 12.0]} receiveShadow castShadow>
        <boxGeometry args={[6.5, 1.0, 0.6]} />
        <meshStandardMaterial color="#f0ede6" roughness={0.88} />
      </mesh>

      {/* ============================================================== */}
      {/* 4. MAIN GALLERY (Z: -6 to 12, X: -13 to 13) */}
      {/* ============================================================== */}
      {/* Far West Wall (X = -13.0, Z: -6 to 12) */}
      <WallMesh
        position={[-13.0, 0, 3.0]}
        size={[0.6, CEILING_HEIGHT, 18]}
      />

      {/* Far East Wall (X = 13.0, Z: -6 to 12) */}
      <WallMesh
        position={[13.0, 0, 3.0]}
        size={[0.6, CEILING_HEIGHT, 18]}
      />

      {/* Freestanding Central Exhibition Partition Walls */}
      {/* West Wing Partition Wall (X = -4.85, Z: -2 to 7) */}
      <WallMesh
        position={[-4.85, 0, 2.5]}
        size={[0.5, CEILING_HEIGHT - 0.6, 9]}
        wallColor="#faf9f5"
      />
      {/* East Wing Partition Wall (X = 4.85, Z: -2 to 7) */}
      <WallMesh
        position={[4.85, 0, 2.5]}
        size={[0.5, CEILING_HEIGHT - 0.6, 9]}
        wallColor="#faf9f5"
      />

      {/* Portal transition walls between Main Gallery and Centerpiece (Z = -6.1) */}
      {/* Left Wing Transition */}
      <WallMesh
        position={[-9.0, 0, -6.1]}
        size={[8.5, CEILING_HEIGHT, 0.6]}
      />
      {/* Right Wing Transition */}
      <WallMesh
        position={[9.0, 0, -6.1]}
        size={[8.5, CEILING_HEIGHT, 0.6]}
      />
      {/* Grand Arch Header above Centerpiece transition */}
      <mesh
        position={[0, CEILING_HEIGHT - 0.6, -6.1]}
        receiveShadow
        castShadow
      >
        <boxGeometry args={[9.5, 1.2, 0.6]} />
        <meshStandardMaterial color="#eeeae2" roughness={0.85} />
      </mesh>

      {/* Grand Portal Columns flanking the entrance to Centerpiece Gallery */}
      <Column position={[-4.4, 0, -6.1]} radius={0.42} />
      <Column position={[4.4, 0, -6.1]} radius={0.42} />

      {/* ============================================================== */}
      {/* 5. CENTERPIECE PAVILION (Z: -21 to -6, X: -10 to 10) */}
      {/* ============================================================== */}
      {/* Centerpiece West Wall (X = -10.0, Z: -21 to -6) */}
      <WallMesh
        position={[-10.0, 0, -13.5]}
        size={[0.6, CEILING_HEIGHT, 15]}
      />

      {/* Centerpiece East Wall (X = 10.0, Z: -21 to -6) */}
      <WallMesh
        position={[10.0, 0, -13.5]}
        size={[0.6, CEILING_HEIGHT, 15]}
      />

      {/* Centerpiece North Wall (Z = -21.0, X: -10 to 10) */}
      <WallMesh
        position={[0, 0, -21.0]}
        size={[20.5, CEILING_HEIGHT, 0.6]}
      />

      {/* Centerpiece Feature Wall Accent Backing (Centerpiece backdrop) */}
      {/* Elevated Feature Panel with subtle champagne/warm gold accent trim */}
      <group position={[0, 0, -20.65]}>
        {/* Accent Wall Plinth */}
        <mesh position={[0, (CEILING_HEIGHT - 0.8) / 2, 0]} receiveShadow>
          <boxGeometry args={[7.2, CEILING_HEIGHT - 0.8, 0.15]} />
          <meshStandardMaterial
            color="#22252a"
            roughness={0.7}
            metalness={0.15}
          />
        </mesh>
        {/* Champagne Gold Frame Border Trim for Centerpiece Display */}
        <mesh position={[0, (CEILING_HEIGHT - 0.8) / 2, 0.08]}>
          <boxGeometry args={[7.4, CEILING_HEIGHT - 0.6, 0.04]} />
          <meshStandardMaterial
            color="#c5a880"
            roughness={0.35}
            metalness={0.7}
          />
        </mesh>
      </group>

      {/* Elegant Architectural Bench Plinths (Minimalist Museum Seating) */}
      <group position={[0, 0, 2.5]}>
        <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
          <boxGeometry args={[3.2, 0.45, 1.2]} />
          <meshStandardMaterial
            color="#3a3733"
            roughness={0.4}
            metalness={0.2}
          />
        </mesh>
        {/* Bench Cushion Top */}
        <mesh position={[0, 0.52, 0]} receiveShadow>
          <boxGeometry args={[3.0, 0.1, 1.0]} />
          <meshStandardMaterial
            color="#dedcd5"
            roughness={0.9}
          />
        </mesh>
      </group>

      <group position={[0, 0, -13.0]}>
        <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
          <boxGeometry args={[3.4, 0.45, 1.2]} />
          <meshStandardMaterial
            color="#3a3733"
            roughness={0.4}
            metalness={0.2}
          />
        </mesh>
        <mesh position={[0, 0.52, 0]} receiveShadow>
          <boxGeometry args={[3.2, 0.1, 1.0]} />
          <meshStandardMaterial
            color="#dedcd5"
            roughness={0.9}
          />
        </mesh>
      </group>
    </group>
  );
}

