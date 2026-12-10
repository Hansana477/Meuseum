"use client";

import React, { useMemo } from "react";
import { PhotoData } from "@/types/museum";
import { useMuseumStore } from "@/store/museumStore";
import { generatePhotoPlacements } from "@/lib/placements";
import { PhotoWall } from "./PhotoWall";

interface PhotoExhibitionProps {
  photos?: PhotoData[];
}

export function PhotoExhibition({ photos: customPhotos }: PhotoExhibitionProps) {
  const storePhotos = useMuseumStore((state) => state.photos);
  const photos = customPhotos || storePhotos;

  // Generate 3D wall placements for the provided photos
  const placements = useMemo(() => {
    return generatePhotoPlacements(photos);
  }, [photos]);

  return (
    <group name="PhotoExhibition">
      <PhotoWall placements={placements} />
    </group>
  );
}

