import { BoundingBox2D, WallCollider } from "@/types/museum";
import { MUSEUM_COLLIDERS } from "./constants";

/**
 * Checks if a circle at (x, z) with given radius intersects an AABB box.
 */
export function circleIntersectsBox(
  x: number,
  z: number,
  radius: number,
  box: BoundingBox2D
): boolean {
  // Find the closest point on the box to the circle center
  const closestX = Math.max(box.minX, Math.min(x, box.maxX));
  const closestZ = Math.max(box.minZ, Math.min(z, box.maxZ));

  const dx = x - closestX;
  const dz = z - closestZ;

  return dx * dx + dz * dz < radius * radius;
}

/**
 * Checks collision against all museum colliders.
 */
export function checkCollisions(
  x: number,
  z: number,
  radius: number,
  colliders: WallCollider[] = MUSEUM_COLLIDERS
): boolean {
  for (let i = 0; i < colliders.length; i++) {
    if (circleIntersectsBox(x, z, radius, colliders[i].box)) {
      return true;
    }
  }
  return false;
}

/**
 * Resolves player movement with sliding along collision surfaces.
 * Evaluates X and Z movement independently so walking at an angle into a wall
 * naturally slides along the wall surface.
 */
export function resolveMovementWithCollision(
  currentX: number,
  currentZ: number,
  targetX: number,
  targetZ: number,
  radius: number,
  colliders: WallCollider[] = MUSEUM_COLLIDERS
): { x: number; z: number } {
  // 1. Try full movement (targetX, targetZ)
  if (!checkCollisions(targetX, targetZ, radius, colliders)) {
    return { x: targetX, z: targetZ };
  }

  // 2. If blocked, try sliding along X (targetX, currentZ)
  const canMoveX = !checkCollisions(targetX, currentZ, radius, colliders);

  // 3. Try sliding along Z (currentX, targetZ)
  const canMoveZ = !checkCollisions(currentX, targetZ, radius, colliders);

  if (canMoveX && !canMoveZ) {
    return { x: targetX, z: currentZ };
  }

  if (canMoveZ && !canMoveX) {
    return { x: currentX, z: targetZ };
  }

  // If both single-axis movements are individually valid (rare corner case), pick the one closer to the intended displacement vector
  if (canMoveX && canMoveZ) {
    const dx = Math.abs(targetX - currentX);
    const dz = Math.abs(targetZ - currentZ);
    if (dx > dz) {
      return { x: targetX, z: currentZ };
    } else {
      return { x: currentX, z: targetZ };
    }
  }

  // 4. Blocked completely in both directions
  return { x: currentX, z: currentZ };
}

