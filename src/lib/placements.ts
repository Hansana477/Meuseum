import { PhotoData, PhotoPlacement } from "@/types/museum";

/**
 * Maps photos to museum exhibition wall positions.
 * Supports dynamic numbers of photos (from 6 up to 20).
 */
export function generatePhotoPlacements(photos: PhotoData[]): PhotoPlacement[] {
  const placements: PhotoPlacement[] = [];

  // Separate centerpiece from standard photos
  const centerpiecePhoto =
    photos.find((p) => p.isCenterpiece) || photos[photos.length - 1];
  const standardPhotos = photos.filter((p) => p.id !== centerpiecePhoto.id);

  // 1. Centerpiece Placement
  if (centerpiecePhoto) {
    placements.push({
      id: `placement-${centerpiecePhoto.id}`,
      photo: centerpiecePhoto,
      position: [0, 2.8, -20.55],
      rotation: [0, 0, 0],
      size: [5.2, 3.2],
      frameColor: "#c5a880", // Champagne gold for centerpiece
      hasSpotlight: true,
    });
  }

  // Pre-configured gallery wall anchor slots (in optimal gallery viewing sequence)
  const wallSlots: Array<{
    position: [number, number, number];
    rotation: [number, number, number];
    defaultSize: {
      portrait: [number, number];
      landscape: [number, number];
      square: [number, number];
    };
  }> = [
    // Main West Wall (Z: 7.5, 2.5, -2.5)
    {
      position: [-12.68, 2.4, 7.5],
      rotation: [0, Math.PI / 2, 0],
      defaultSize: {
        portrait: [1.6, 2.2],
        landscape: [2.4, 1.6],
        square: [1.8, 1.8],
      },
    },
    {
      position: [-12.68, 2.4, 2.5],
      rotation: [0, Math.PI / 2, 0],
      defaultSize: {
        portrait: [1.6, 2.2],
        landscape: [2.4, 1.6],
        square: [1.8, 1.8],
      },
    },
    {
      position: [-12.68, 2.4, -2.5],
      rotation: [0, Math.PI / 2, 0],
      defaultSize: {
        portrait: [1.6, 2.2],
        landscape: [2.4, 1.6],
        square: [1.8, 1.8],
      },
    },

    // Main East Wall (Z: 7.5, 2.5, -2.5)
    {
      position: [12.68, 2.4, 7.5],
      rotation: [0, -Math.PI / 2, 0],
      defaultSize: {
        portrait: [1.6, 2.2],
        landscape: [2.4, 1.6],
        square: [1.8, 1.8],
      },
    },
    {
      position: [12.68, 2.4, 2.5],
      rotation: [0, -Math.PI / 2, 0],
      defaultSize: {
        portrait: [1.6, 2.2],
        landscape: [2.4, 1.6],
        square: [1.8, 1.8],
      },
    },
    {
      position: [12.68, 2.4, -2.5],
      rotation: [0, -Math.PI / 2, 0],
      defaultSize: {
        portrait: [1.6, 2.2],
        landscape: [2.4, 1.6],
        square: [1.8, 1.8],
      },
    },

    // West Partition Wall (East face, facing aisle)
    {
      position: [-4.58, 2.4, 5.0],
      rotation: [0, Math.PI / 2, 0],
      defaultSize: {
        portrait: [1.5, 2.1],
        landscape: [2.2, 1.5],
        square: [1.7, 1.7],
      },
    },
    {
      position: [-4.58, 2.4, 0.0],
      rotation: [0, Math.PI / 2, 0],
      defaultSize: {
        portrait: [1.5, 2.1],
        landscape: [2.2, 1.5],
        square: [1.7, 1.7],
      },
    },

    // East Partition Wall (West face, facing aisle)
    {
      position: [4.58, 2.4, 5.0],
      rotation: [0, -Math.PI / 2, 0],
      defaultSize: {
        portrait: [1.5, 2.1],
        landscape: [2.2, 1.5],
        square: [1.7, 1.7],
      },
    },
    {
      position: [4.58, 2.4, 0.0],
      rotation: [0, -Math.PI / 2, 0],
      defaultSize: {
        portrait: [1.5, 2.1],
        landscape: [2.2, 1.5],
        square: [1.7, 1.7],
      },
    },

    // Centerpiece Pavilion Side Wings
    {
      position: [-9.68, 2.4, -13.5],
      rotation: [0, Math.PI / 2, 0],
      defaultSize: {
        portrait: [1.6, 2.2],
        landscape: [2.4, 1.6],
        square: [1.8, 1.8],
      },
    },
    {
      position: [9.68, 2.4, -13.5],
      rotation: [0, -Math.PI / 2, 0],
      defaultSize: {
        portrait: [1.6, 2.2],
        landscape: [2.4, 1.6],
        square: [1.8, 1.8],
      },
    },
  ];

  // Map each standard photo to an available slot
  for (let i = 0; i < standardPhotos.length && i < wallSlots.length; i++) {
    const photo = standardPhotos[i];
    const slot = wallSlots[i];
    const size = slot.defaultSize[photo.orientation];

    placements.push({
      id: `placement-${photo.id}`,
      photo,
      position: slot.position,
      rotation: slot.rotation,
      size,
      frameColor: "#1d1c1a", // Deep gallery espresso/bronze wood
      hasSpotlight: true,
    });
  }

  return placements;
}

