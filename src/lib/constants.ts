import { MuseumConfig, WallCollider } from "@/types/museum";

export const MUSEUM_CONFIG: MuseumConfig = {
  playerEyeHeight: 1.7,
  playerRadius: 0.45,
  walkSpeed: 4.2,
  lookSensitivity: 0.0022,
  mobileLookSensitivity: 0.0035,
  spawnPosition: [0, 1.7, 18],
  spawnRotation: [0, 0], // Yaw 0 is facing negative Z (into the museum)
};

export const CEILING_HEIGHT = 6.0;

// Wall thickness constants for clean alignment
const T = 0.5; // Wall thickness

/**
 * Solid architectural colliders (AABB boxes: minX, maxX, minZ, maxZ)
 * The player circle with radius `playerRadius` will slide along these boundaries.
 */
export const MUSEUM_COLLIDERS: WallCollider[] = [
  // --- ENTRANCE FOYER (Z: 12 to 22, X: -6 to 6) ---
  // Entrance South Wall (Back wall behind spawn)
  {
    id: "entrance-south",
    box: { minX: -6.5, maxX: 6.5, minZ: 21.8, maxZ: 22.8 },
    description: "Entrance back wall",
  },
  // Entrance West Wall
  {
    id: "entrance-west",
    box: { minX: -6.5, maxX: -5.5, minZ: 12.0, maxZ: 22.5 },
    description: "Entrance left wall",
  },
  // Entrance East Wall
  {
    id: "entrance-east",
    box: { minX: 5.5, maxX: 6.5, minZ: 12.0, maxZ: 22.5 },
    description: "Entrance right wall",
  },
  // Entrance North Portal Left Wall (Z: 11.7 to 12.3, X: -13 to -3)
  {
    id: "entrance-portal-west",
    box: { minX: -13.5, maxX: -3.0, minZ: 11.7, maxZ: 12.5 },
    description: "Entrance to main hall transition west",
  },
  // Entrance North Portal Right Wall (Z: 11.7 to 12.3, X: 3 to 13)
  {
    id: "entrance-portal-east",
    box: { minX: 3.0, maxX: 13.5, minZ: 11.7, maxZ: 12.5 },
    description: "Entrance to main hall transition east",
  },

  // --- MAIN GALLERY (Z: -6 to 12, X: -13 to 13) ---
  // Main Gallery West Wall
  {
    id: "main-west",
    box: { minX: -13.5, maxX: -12.5, minZ: -6.5, maxZ: 12.5 },
    description: "Main gallery far west wall",
  },
  // Main Gallery East Wall
  {
    id: "main-east",
    box: { minX: 12.5, maxX: 13.5, minZ: -6.5, maxZ: 12.5 },
    description: "Main gallery far east wall",
  },
  // Central Wing Partition Wall (West - freestanding)
  {
    id: "partition-west",
    box: { minX: -5.2, maxX: -4.5, minZ: -2.0, maxZ: 7.0 },
    description: "Interior exhibition partition wall west",
  },
  // Central Wing Partition Wall (East - freestanding)
  {
    id: "partition-east",
    box: { minX: 4.5, maxX: 5.2, minZ: -2.0, maxZ: 7.0 },
    description: "Interior exhibition partition wall east",
  },

  // Main Gallery North Portal Left Wall (Z: -6.5 to -5.7, X: -13.5 to -4.5)
  {
    id: "main-north-portal-west",
    box: { minX: -13.5, maxX: -4.5, minZ: -6.5, maxZ: -5.7 },
    description: "Main hall to centerpiece transition west",
  },
  // Main Gallery North Portal Right Wall (Z: -6.5 to -5.7, X: 4.5 to 13.5)
  {
    id: "main-north-portal-east",
    box: { minX: 4.5, maxX: 13.5, minZ: -6.5, maxZ: -5.7 },
    description: "Main hall to centerpiece transition east",
  },

  // --- CENTERPIECE PAVILION (Z: -21 to -6, X: -10 to 10) ---
  // Centerpiece West Wall
  {
    id: "centerpiece-west",
    box: { minX: -10.5, maxX: -9.5, minZ: -21.5, maxZ: -5.7 },
    description: "Centerpiece gallery west wall",
  },
  // Centerpiece East Wall
  {
    id: "centerpiece-east",
    box: { minX: 9.5, maxX: 10.5, minZ: -21.5, maxZ: -5.7 },
    description: "Centerpiece gallery east wall",
  },
  // Centerpiece Far North Wall (Backdrop for future centerpiece artwork)
  {
    id: "centerpiece-north",
    box: { minX: -10.5, maxX: 10.5, minZ: -21.5, maxZ: -20.5 },
    description: "Centerpiece feature wall",
  },
  // Centerpiece Feature Pedestal / Display buffer wall in corner alcoves
  {
    id: "centerpiece-pillar-west",
    box: { minX: -4.8, maxX: -4.0, minZ: -6.5, maxZ: -5.5 },
    description: "Architectural portal column west",
  },
  {
    id: "centerpiece-pillar-east",
    box: { minX: 4.0, maxX: 4.8, minZ: -6.5, maxZ: -5.5 },
    description: "Architectural portal column east",
  },
  // --- BENCH COLLIDERS ---
  {
    id: "bench-main-hall",
    box: { minX: -1.7, maxX: 1.7, minZ: 1.8, maxZ: 3.2 },
    description: "Main hall central seating bench",
  },
  {
    id: "bench-centerpiece",
    box: { minX: -1.8, maxX: 1.8, minZ: -13.8, maxZ: -12.2 },
    description: "Centerpiece pavilion central seating bench",
  },
  // --- ENTRANCE DEDICATION PEDESTAL ---
  {
    id: "dedication-pedestal",
    box: { minX: -3.05, maxX: -2.15, minZ: 16.1, maxZ: 16.9 },
    description: "Entrance dedication plaque pedestal",
  },
  // --- GALLERY PLANT PLANTERS ---
  {
    id: "plant-entrance-west",
    box: { minX: -5.6, maxX: -4.6, minZ: 20.5, maxZ: 21.5 },
  },
  {
    id: "plant-entrance-east",
    box: { minX: 4.6, maxX: 5.6, minZ: 20.5, maxZ: 21.5 },
  },
  {
    id: "plant-portal-west",
    box: { minX: -5.8, maxX: -4.8, minZ: -6.6, maxZ: -5.6 },
  },
  {
    id: "plant-portal-east",
    box: { minX: 4.8, maxX: 5.8, minZ: -6.6, maxZ: -5.6 },
  },
  {
    id: "plant-centerpiece-west",
    box: { minX: -9.3, maxX: -8.3, minZ: -20.3, maxZ: -19.3 },
  },
  {
    id: "plant-centerpiece-east",
    box: { minX: 8.3, maxX: 9.3, minZ: -20.3, maxZ: -19.3 },
  },
];
