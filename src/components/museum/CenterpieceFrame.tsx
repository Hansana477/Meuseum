"use client";

import React, { useState, useEffect, useMemo } from "react";
import * as THREE from "three";
import { PhotoPlacement } from "@/types/museum";
import { useMuseumStore } from "@/store/museumStore";

interface CenterpieceFrameProps {
  placement: PhotoPlacement;
}

export function CenterpieceFrame({ placement }: CenterpieceFrameProps) {
  const { photo, position, rotation, size } = placement;
  const [frameW, frameH] = size;

  const setSelectedPhoto = useMuseumStore((state) => state.setSelectedPhoto);
  const hoveredPhotoId = useMuseumStore((state) => state.hoveredPhotoId);
  const setHoveredPhotoId = useMuseumStore((state) => state.setHoveredPhotoId);

  const isHovered = hoveredPhotoId === photo.id;

  // Mat board margins
  const matBorder = 0.12;
  const imageW = frameW - matBorder * 2;
  const imageH = frameH - matBorder * 2;
  const frameDepth = 0.1;
  const frameBorderWidth = 0.09;

  // Texture state
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  // Fallback canvas texture
  const fallbackTexture = useMemo(() => {
    if (typeof window === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 640;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#121418";
      ctx.fillRect(0, 0, 1024, 640);
      ctx.strokeStyle = "#c5a880";
      ctx.lineWidth = 6;
      ctx.strokeRect(30, 30, 964, 580);
      ctx.fillStyle = "#e4d5be";
      ctx.font = "italic 44px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(photo.title, 512, 300);
      ctx.font = "24px sans-serif";
      ctx.fillStyle = "#a1a7b5";
      ctx.fillText(photo.subtitle || "The Centerpiece", 512, 350);
    }
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [photo.title, photo.subtitle]);

  useEffect(() => {
    let isMounted = true;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");

    loader.load(
      photo.url,
      (loadedTexture) => {
        if (!isMounted) return;
        loadedTexture.colorSpace = THREE.SRGBColorSpace;
        loadedTexture.minFilter = THREE.LinearMipmapLinearFilter;
        loadedTexture.magFilter = THREE.LinearFilter;
        loadedTexture.generateMipmaps = true;
        setTexture(loadedTexture);
      },
      undefined,
      (err) => {
        console.warn(`Could not load centerpiece image ${photo.url}, using fallback.`, err);
        if (isMounted) setTexture(fallbackTexture);
      }
    );

    return () => {
      isMounted = false;
    };
  }, [photo.url, fallbackTexture]);

  return (
    <group position={position} rotation={rotation}>
      <group
        onClick={(e) => {
          e.stopPropagation();
          setSelectedPhoto(photo);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredPhotoId(photo.id);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHoveredPhotoId(null);
          document.body.style.cursor = "auto";
        }}
      >
        {/* ============================================================== */}
        {/* 1. MONUMENTAL FRAME BORDERS */}
        {/* ============================================================== */}
        {/* Dark Brushed Bronze Outer Frame */}
        <mesh position={[0, 0, frameDepth / 2]} castShadow receiveShadow>
          <boxGeometry
            args={[
              frameW + frameBorderWidth * 2,
              frameH + frameBorderWidth * 2,
              frameDepth,
            ]}
          />
          <meshStandardMaterial
            color={isHovered ? "#353029" : "#181a1f"}
            roughness={0.4}
            metalness={0.3}
          />
        </mesh>

        {/* Champagne Gold Fillet Trim */}
        <mesh position={[0, 0, frameDepth + 0.003]}>
          <boxGeometry args={[frameW + 0.04, frameH + 0.04, 0.01]} />
          <meshStandardMaterial
            color={isHovered ? "#e8dbc6" : "#c5a880"}
            roughness={0.25}
            metalness={0.75}
          />
        </mesh>

        {/* ============================================================== */}
        {/* 2. PASSE-PARTOUT (MAT BOARD) */}
        {/* ============================================================== */}
        <mesh position={[0, 0, frameDepth + 0.006]} receiveShadow>
          <planeGeometry args={[frameW, frameH]} />
          <meshStandardMaterial
            color="#f7f5ed"
            roughness={0.96}
            metalness={0.0}
          />
        </mesh>

        {/* ============================================================== */}
        {/* 3. CENTERPIECE ARTWORK PLANE */}
        {/* ============================================================== */}
        <mesh position={[0, 0, frameDepth + 0.01]} receiveShadow>
          <planeGeometry args={[imageW, imageH]} />
          <meshStandardMaterial
            map={texture || fallbackTexture}
            roughness={0.2}
            metalness={0.02}
          />
        </mesh>

        {/* Protective Museum Glass Layer */}
        <mesh position={[0, 0, frameDepth + 0.014]}>
          <planeGeometry args={[imageW, imageH]} />
          <meshPhysicalMaterial
            transparent
            opacity={0.06}
            roughness={0.04}
            reflectivity={0.95}
            color="#ffffff"
          />
        </mesh>

        {/* ============================================================== */}
        {/* 4. GRAND CENTERPIECE EXHIBITION PLAQUE */}
        {/* ============================================================== */}
        <group position={[0, -frameH / 2 - 0.22, frameDepth / 2]}>
          <mesh receiveShadow>
            <boxGeometry args={[0.9, 0.16, 0.02]} />
            <meshStandardMaterial
              color="#1a1c20"
              roughness={0.4}
              metalness={0.5}
            />
          </mesh>
          <mesh position={[0, 0, 0.012]}>
            <planeGeometry args={[0.86, 0.13]} />
            <meshStandardMaterial
              color="#c5a880"
              roughness={0.35}
              metalness={0.7}
            />
          </mesh>
        </group>
      </group>

      {/* ============================================================== */}
      {/* 5. TRIPLE CENTERPIECE SPOTLIGHTS */}
      {/* ============================================================== */}
      {/* Center Spotlight */}
      <spotLight
        position={[0, frameH / 2 + 2.2, 2.5]}
        target-position={[0, 0, 0]}
        color="#fff5e8"
        intensity={3.2}
        distance={9}
        angle={Math.PI / 4}
        penumbra={0.6}
        castShadow
      />
      {/* Left Spotlight */}
      <spotLight
        position={[-1.8, frameH / 2 + 2.0, 2.2]}
        target-position={[-1.2, 0, 0]}
        color="#ffeacc"
        intensity={2.2}
        distance={8}
        angle={Math.PI / 5}
        penumbra={0.7}
      />
      {/* Right Spotlight */}
      <spotLight
        position={[1.8, frameH / 2 + 2.0, 2.2]}
        target-position={[1.2, 0, 0]}
        color="#ffeacc"
        intensity={2.2}
        distance={8}
        angle={Math.PI / 5}
        penumbra={0.7}
      />
    </group>
  );
}

