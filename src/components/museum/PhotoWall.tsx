"use client";

import React from "react";
import { PhotoPlacement } from "@/types/museum";
import { PhotoFrame } from "./PhotoFrame";
import { CenterpieceFrame } from "./CenterpieceFrame";

interface PhotoWallProps {
  placements: PhotoPlacement[];
}

export function PhotoWall({ placements }: PhotoWallProps) {
  return (
    <group name="PhotoWall">
      {placements.map((placement) =>
        placement.photo.isCenterpiece ? (
          <CenterpieceFrame key={placement.id} placement={placement} />
        ) : (
          <PhotoFrame key={placement.id} placement={placement} />
        )
      )}
    </group>
  );
}

