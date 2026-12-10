"use client";

import React, { useMemo, useState } from "react";
import * as THREE from "three";
import { useMuseumStore } from "@/store/museumStore";

interface DedicationPlaqueProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export function DedicationPlaque({
  position = [-2.6, 0, 16.5],
  rotation = [0, Math.PI / 4, 0], // Angled welcomingly towards the entrance aisle
}: DedicationPlaqueProps) {
  const dedication = useMuseumStore((state) => state.dedication);
  const setIsDedicationModalOpen = useMuseumStore(
    (state) => state.setIsDedicationModalOpen
  );
  const [isHovered, setIsHovered] = useState(false);

  // Generate crisp high-resolution engraved bronze/brass plaque texture
  const plaqueTexture = useMemo(() => {
    if (typeof window === "undefined") return null;

    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 720;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      // 1. Brushed brass / dark bronze background
      const grad = ctx.createLinearGradient(0, 0, 1024, 720);
      grad.addColorStop(0, "#221e1a");
      grad.addColorStop(0.5, "#2c2621");
      grad.addColorStop(1, "#1c1815");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 720);

      // 2. Engraved metallic borders
      ctx.strokeStyle = "#c5a880";
      ctx.lineWidth = 4;
      ctx.strokeRect(32, 32, 960, 656);

      ctx.strokeStyle = "#8a7356";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(42, 42, 940, 636);

      // Decorative corner flourishes
      const cornerSize = 24;
      const corners = [
        [32, 32],
        [992, 32],
        [32, 688],
        [992, 688],
      ];
      ctx.fillStyle = "#c5a880";
      corners.forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.arc(cx, cy, 6, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Header badge
      ctx.fillStyle = "#a89070";
      ctx.font = "500 18px sans-serif";
      ctx.textAlign = "center";
      ctx.letterSpacing = "6px";
      ctx.fillText("EXHIBITION DEDICATION", 512, 100);

      // Thin divider
      ctx.strokeStyle = "rgba(197, 168, 128, 0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(360, 120);
      ctx.lineTo(664, 120);
      ctx.stroke();

      // 4. Recipient Name
      ctx.fillStyle = "#f5eee4";
      ctx.font = "italic 44px Georgia, serif";
      ctx.fillText(`For ${dedication.recipientName}`, 512, 185);

      // 5. Exhibition Title
      ctx.fillStyle = "#c5a880";
      ctx.font = "600 28px Georgia, serif";
      ctx.letterSpacing = "2px";
      ctx.fillText(dedication.title.toUpperCase(), 512, 235);

      // 6. Personal Message (Wrapped lines)
      ctx.fillStyle = "#e2ddd5";
      ctx.font = "300 22px Georgia, serif";
      ctx.letterSpacing = "1px";

      const words = dedication.message.split(" ");
      let line = "";
      let y = 320;
      const maxWidth = 800;
      const lineHeight = 38;

      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + " ";
        const metrics = ctx.measureText(testLine);
        if (metrics.width > maxWidth && n > 0) {
          ctx.fillText(line.trim(), 512, y);
          line = words[n] + " ";
          y += lineHeight;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line.trim(), 512, y);

      // 7. Signature & Date
      ctx.fillStyle = "#c5a880";
      ctx.font = "italic 26px Georgia, serif";
      ctx.fillText(dedication.signature, 512, 580);

      if (dedication.date) {
        ctx.fillStyle = "#8d857a";
        ctx.font = "16px sans-serif";
        ctx.fillText(dedication.date, 512, 625);
      }
    }

    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  }, [dedication]);

  return (
    <group position={position} rotation={rotation} name="DedicationPlaque">
      {/* ============================================================== */}
      {/* 1. SCULPTURAL PEDESTAL BASE */}
      {/* ============================================================== */}
      {/* Ground Plinth */}
      <mesh position={[0, 0.08, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.7, 0.16, 0.55]} />
        <meshStandardMaterial color="#1a1c20" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Upright Column / Stand */}
      <mesh position={[0, 0.55, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.35, 0.9, 0.28]} />
        <meshStandardMaterial color="#22252a" roughness={0.6} metalness={0.15} />
      </mesh>

      {/* Brushed Gold Collar Ring */}
      <mesh position={[0, 0.98, 0]} receiveShadow>
        <boxGeometry args={[0.38, 0.05, 0.31]} />
        <meshStandardMaterial color="#c5a880" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* ============================================================== */}
      {/* 2. ANGLED LECTERN HEAD & DEDICATION PLAQUE */}
      {/* ============================================================== */}
      {/* Angled head tilted 25° (Math.PI / 7.2) for comfortable visitor reading */}
      <group
        position={[0, 1.05, 0.05]}
        rotation={[-Math.PI / 7.2, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          setIsDedicationModalOpen(true);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setIsHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setIsHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        {/* Plaque Backing Plate */}
        <mesh position={[0, 0, 0.015]} receiveShadow castShadow>
          <boxGeometry args={[1.04, 0.74, 0.035]} />
          <meshStandardMaterial
            color={isHovered ? "#3d362d" : "#1a1815"}
            roughness={0.4}
            metalness={0.3}
          />
        </mesh>

        {/* Champagne Gold Outer Bevel Rim */}
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[1.02, 0.72, 0.01]} />
          <meshStandardMaterial
            color={isHovered ? "#e8dbc6" : "#c5a880"}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>

        {/* Engraved Plaque Surface */}
        <mesh position={[0, 0, 0.036]} receiveShadow>
          <planeGeometry args={[0.96, 0.66]} />
          <meshStandardMaterial
            map={plaqueTexture || undefined}
            roughness={0.35}
            metalness={0.1}
          />
        </mesh>

        {/* Subtle glass reflection cover */}
        <mesh position={[0, 0, 0.04]}>
          <planeGeometry args={[0.96, 0.66]} />
          <meshPhysicalMaterial
            transparent
            opacity={0.06}
            roughness={0.05}
            reflectivity={0.9}
            color="#ffffff"
          />
        </mesh>
      </group>

      {/* ============================================================== */}
      {/* 3. DEDICATED WARM OVERHEAD SPOTLIGHT */}
      {/* ============================================================== */}
      <spotLight
        position={[0, 3.8, 1.2]}
        target-position={[0, 1.0, 0]}
        color="#fff0df"
        intensity={2.8}
        distance={6}
        angle={Math.PI / 5}
        penumbra={0.7}
      />
    </group>
  );
}

