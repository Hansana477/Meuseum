"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useMuseumStore } from "@/store/museumStore";
import { Play, Pause } from "lucide-react";

interface ExhibitionScreenProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  size?: [number, number]; // [width, height] in meters
}

export function ExhibitionScreen({
  position = [-5.12, 2.4, 2.5], // West face of West partition wall
  rotation = [0, -Math.PI / 2, 0], // Facing West into the West Wing
  size = [3.2, 1.8], // 16:9 widescreen display
}: ExhibitionScreenProps) {
  const [w, h] = size;
  const dedication = useMuseumStore((state) => state.dedication);
  const isVideoPlaying = useMuseumStore((state) => state.isVideoPlaying);
  const setIsVideoPlaying = useMuseumStore((state) => state.setIsVideoPlaying);

  const [videoTexture, setVideoTexture] = useState<THREE.VideoTexture | null>(
    null
  );
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Initialize HTML5 Video element and VideoTexture
  useEffect(() => {
    if (typeof window === "undefined" || !dedication.videoUrl) return;

    const video = document.createElement("video");
    video.src = dedication.videoUrl;
    video.crossOrigin = "anonymous";
    video.loop = true;
    video.muted = true; // Muted by default so browsers allow smooth autoplay
    video.playsInline = true;
    video.autoplay = true;

    video.play().catch((err) => {
      console.warn("Autoplay muted video was deferred by browser policy:", err);
    });

    const texture = new THREE.VideoTexture(video);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;

    videoRef.current = video;
    setVideoTexture(texture);

    return () => {
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [dedication.videoUrl]);

  // Sync play/pause state
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsVideoPlaying(true);
    } else {
      videoRef.current.pause();
      setIsVideoPlaying(false);
    }
  };

  return (
    <group position={position} rotation={rotation} name="ExhibitionScreen">
      {/* Outer Minimalist Bezel Frame */}
      <mesh position={[0, 0, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.08, h + 0.08, 0.07]} />
        <meshStandardMaterial color="#121316" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Subtle Champagne Gold Trim Border */}
      <mesh position={[0, 0, 0.076]}>
        <boxGeometry args={[w + 0.02, h + 0.02, 0.005]} />
        <meshStandardMaterial
          color="#c5a880"
          roughness={0.25}
          metalness={0.8}
        />
      </mesh>

      {/* Screen Display Surface (Video or Ambient Fallback) */}
      <mesh
        position={[0, 0, 0.08]}
        onClick={(e) => {
          e.stopPropagation();
          togglePlay();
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
        <planeGeometry args={[w, h]} />
        {videoTexture ? (
          <meshBasicMaterial map={videoTexture} />
        ) : (
          <meshStandardMaterial
            color="#08090a"
            roughness={0.1}
            metalness={0.9}
          />
        )}
      </mesh>

      {/* Title Card Beneath Video Display */}
      <group position={[0, -h / 2 - 0.16, 0.04]}>
        <mesh receiveShadow>
          <boxGeometry args={[0.7, 0.12, 0.015]} />
          <meshStandardMaterial
            color="#1c1e22"
            roughness={0.5}
            metalness={0.4}
          />
        </mesh>
        <mesh position={[0, 0, 0.009]}>
          <planeGeometry args={[0.66, 0.09]} />
          <meshStandardMaterial
            color="#c5a880"
            roughness={0.3}
            metalness={0.6}
          />
        </mesh>
      </group>

      {/* Dedicated Overhead Screen Spotlight */}
      <spotLight
        position={[0, h / 2 + 1.8, 1.6]}
        target-position={[0, 0, 0]}
        color="#eef5ff"
        intensity={1.8}
        distance={7}
        angle={Math.PI / 4.5}
        penumbra={0.8}
      />
    </group>
  );
}

