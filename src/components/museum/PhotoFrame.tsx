"use client";

import React, { useState, useEffect, useMemo } from "react";
import * as THREE from "three";
import { PhotoPlacement } from "@/types/museum";
import { useMuseumStore } from "@/store/museumStore";

interface PhotoFrameProps {
  placement: PhotoPlacement;
}

export function PhotoFrame({ placement }: PhotoFrameProps) {
  const { photo, position, rotation, size, frameColor = "#1a1816" } = placement;
  const [frameW, frameH] = size;

  const setSelectedPhoto = useMuseumStore((state) => state.setSelectedPhoto);
  const hoveredPhotoId = useMuseumStore((state) => state.hoveredPhotoId);
  const setHoveredPhotoId = useMuseumStore((state) => state.setHoveredPhotoId);

  const isHovered = hoveredPhotoId === photo.id;

  // Mat board (passe-partout) borders
  const matBorder = 0.08;
  const imageW = frameW - matBorder * 2;
  const imageH = frameH - matBorder * 2;
  const frameDepth = 0.07;
  const frameBorderWidth = 0.05;

  // Texture loading state
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  // Generate fallback procedural texture while loading or on network failure
  const fallbackTexture = useMemo(() => {
    if (typeof window === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#1e2025";
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = "#c5a880";
      ctx.lineWidth = 4;
      ctx.strokeRect(20, 20, 472, 472);
      ctx.fillStyle = "#e4d5be";
      ctx.font = "italic 28px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(photo.title, 256, 240);
      ctx.font = "18px sans-serif";
      ctx.fillStyle = "#8a8f9d";
      ctx.fillText(photo.subtitle || "Gallery Exhibition", 256, 280);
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
        console.warn(`Could not load image ${photo.url}, using gallery fallback.`, err);
        if (isMounted) setTexture(fallbackTexture);
      }
    );

    return () => {
      isMounted = false;
    };
  }, [photo.url, fallbackTexture]);

  return (
    <group position={position} rotation={rotation}>
      {/* Interactive Hitbox & Container */}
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
        {/* 1. OUTER WOODEN / BRONZE FRAME BORDER */}
        {/* ============================================================== */}
        {/* Outer Frame Backing */}
        <mesh position={[0, 0, frameDepth / 2]} castShadow receiveShadow>
          <boxGeometry
            args={[
              frameW + frameBorderWidth * 2,
              frameH + frameBorderWidth * 2,
              frameDepth,
            ]}
          />
          <meshStandardMaterial
            color={isHovered ? "#3d362d" : frameColor}
            roughness={0.4}
            metalness={0.2}
          />
        </mesh>

        {/* Inner Molding Inset Trim (Subtle gold accent line) */}
        <mesh position={[0, 0, frameDepth + 0.002]}>
          <boxGeometry args={[frameW + 0.01, frameH + 0.01, 0.005]} />
          <meshStandardMaterial
            color={isHovered ? "#e4d5be" : "#c5a880"}
            roughness={0.3}
            metalness={0.6}
          />
        </mesh>

        {/* ============================================================== */}
        {/* 2. PASSE-PARTOUT (MAT BOARD) */}
        {/* ============================================================== */}
        <mesh position={[0, 0, frameDepth + 0.004]} receiveShadow>
          <planeGeometry args={[frameW, frameH]} />
          <meshStandardMaterial
            color="#faf8f5"
            roughness={0.95}
            metalness={0.0}
          />
        </mesh>

        {/* ============================================================== */}
        {/* 3. ARTWORK PHOTOGRAPH PLANE */}
        {/* ============================================================== */}
        <mesh position={[0, 0, frameDepth + 0.008]} receiveShadow>
          <planeGeometry args={[imageW, imageH]} />
          <meshStandardMaterial
            map={texture || fallbackTexture}
            roughness={0.25}
            metalness={0.02}
          />
        </mesh>

        {/* Protective Museum Glass Layer with Subtle Specular Sheen */}
        <mesh position={[0, 0, frameDepth + 0.01]}>
          <planeGeometry args={[imageW, imageH]} />
          <meshPhysicalMaterial
            transparent
            opacity={0.08}
            roughness={0.05}
            reflectivity={0.9}
            color="#ffffff"
          />
        </mesh>

        {/* ============================================================== */}
        {/* 4. GALLERY EXHIBITION PLAQUE CARD (Below Frame) */}
        {/* ============================================================== */}
        <group position={[0, -frameH / 2 - 0.16, frameDepth / 2]}>
          {/* Plaque Plate */}
          <mesh receiveShadow>
            <boxGeometry args={[0.55, 0.12, 0.015]} />
            <meshStandardMaterial
              color="#202226"
              roughness={0.5}
              metalness={0.4}
            />
          </mesh>
          {/* Plaque Gold Trim */}
          <mesh position={[0, 0, 0.009]}>
            <planeGeometry args={[0.53, 0.1]} />
            <meshStandardMaterial
              color="#c5a880"
              roughness={0.4}
              metalness={0.5}
            />
          </mesh>
        </group>
      </group>

      {/* ============================================================== */}
      {/* 5. DEDICATED OVERHEAD EXHIBITION SPOTLIGHT */}
      {/* ============================================================== */}
      <spotLight
        position={[0, frameH / 2 + 1.6, 1.4]}
        target-position={[0, 0, 0]}
        color="#fff4e6"
        intensity={2.2}
        distance={6.5}
        angle={Math.PI / 5}
        penumbra={0.7}
      />
    </group>
  );
}

