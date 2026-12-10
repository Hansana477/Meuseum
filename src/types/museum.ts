export interface Vector3D {
  x: number;
  y: number;
  z: number;
}

export interface BoundingBox2D {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface WallCollider {
  id: string;
  box: BoundingBox2D;
  description?: string;
}

export interface MovementInput {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
}

export interface JoystickVector {
  x: number;
  y: number;
}

export interface LookDelta {
  x: number;
  y: number;
}

export interface MuseumConfig {
  playerEyeHeight: number;
  playerRadius: number;
  walkSpeed: number;
  lookSensitivity: number;
  mobileLookSensitivity: number;
  spawnPosition: [number, number, number];
  spawnRotation: [number, number]; // [yaw, pitch]
}

export type PhotoOrientation = "portrait" | "landscape" | "square";

export interface PhotoData {
  id: string;
  url: string;
  title: string;
  subtitle?: string;
  description?: string;
  date?: string;
  orientation: PhotoOrientation;
  isCenterpiece?: boolean;
}

export interface PhotoPlacement {
  id: string;
  photo: PhotoData;
  position: [number, number, number];
  rotation: [number, number, number]; // Euler angles [x, y, z] in radians
  size: [number, number]; // [width, height] in meters
  frameColor?: string;
  hasSpotlight?: boolean;
}

export interface DedicationData {
  recipientName: string;
  title: string;
  message: string;
  signature: string;
  date?: string;
  videoUrl?: string; // Optional short video for exhibition screen
}

