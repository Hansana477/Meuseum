"use client";

import React, { useEffect } from "react";
import { useProgress } from "@react-three/drei";
import { MuseumEnvironment } from "./MuseumEnvironment";
import { MuseumLighting } from "./MuseumLighting";
import { FirstPersonController } from "./FirstPersonController";
import { PhotoExhibition } from "./PhotoExhibition";
import { DedicationPlaque } from "./DedicationPlaque";
import { ExhibitionScreen } from "./ExhibitionScreen";
import { GalleryPlants } from "./GalleryPlants";
import { useMuseumStore } from "@/store/museumStore";

export function MuseumScene() {
  const { progress, active } = useProgress();
  const setIsLoaded = useMuseumStore((state) => state.setIsLoaded);
  const setLoadingProgress = useMuseumStore(
    (state) => state.setLoadingProgress
  );

  useEffect(() => {
    setLoadingProgress(Math.round(progress));
    if (!active && progress === 100) {
      setIsLoaded(true);
    }
  }, [progress, active, setIsLoaded, setLoadingProgress]);

  // Fallback in case there are no heavy external assets waiting to be loaded
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadingProgress(100);
      setIsLoaded(true);
    }, 500);
    return () => clearTimeout(timer);
  }, [setIsLoaded, setLoadingProgress]);

  return (
    <>
      <MuseumLighting />
      <MuseumEnvironment />
      <DedicationPlaque />
      <ExhibitionScreen />
      <GalleryPlants />
      <PhotoExhibition />
      <FirstPersonController />
    </>
  );
}
