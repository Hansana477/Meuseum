"use client";

import React, { useCallback, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useMuseumStore } from "@/store/museumStore";
import { MUSEUM_CONFIG } from "@/lib/constants";
import { resolveMovementWithCollision } from "@/lib/collisions";
import { DesktopControls } from "./DesktopControls";

export function FirstPersonController() {
  const { camera } = useThree();

  // Position & Velocity references (stored outside React state for 60fps)
  const position = useRef<THREE.Vector3>(
    new THREE.Vector3(...MUSEUM_CONFIG.spawnPosition)
  );
  const velocity = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));

  // Euler angles: yaw (horizontal Y-rotation) & pitch (vertical X-rotation)
  const yaw = useRef<number>(MUSEUM_CONFIG.spawnRotation[0]);
  const pitch = useRef<number>(MUSEUM_CONFIG.spawnRotation[1]);

  // Accumulated look deltas to process in useFrame
  const lookDelta = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Store access
  const isEntered = useMuseumStore((state) => state.isEntered);
  const keyboardInput = useMuseumStore((state) => state.keyboardInput);
  const joystickInput = useMuseumStore((state) => state.joystickInput);
  const touchLookDelta = useMuseumStore((state) => state.touchLookDelta);
  const setTouchLookDelta = useMuseumStore((state) => state.setTouchLookDelta);

  // Callback to register mouse look delta from DesktopControls
  const handleDesktopLook = useCallback((dx: number, dy: number) => {
    lookDelta.current.x += dx * MUSEUM_CONFIG.lookSensitivity;
    lookDelta.current.y += dy * MUSEUM_CONFIG.lookSensitivity;
  }, []);

  useFrame((_, delta) => {
    if (!isEntered) return;

    // Clamp delta to avoid huge jumps if user unfocuses tab
    const dt = Math.min(delta, 0.1);

    // 1. PROCESS ROTATION (Mouse + Mobile Touch)
    // Combine desktop mouse delta and mobile touch delta
    let totalYawDelta = lookDelta.current.x;
    let totalPitchDelta = lookDelta.current.y;

    if (touchLookDelta.x !== 0 || touchLookDelta.y !== 0) {
      totalYawDelta += touchLookDelta.x * MUSEUM_CONFIG.mobileLookSensitivity;
      totalPitchDelta += touchLookDelta.y * MUSEUM_CONFIG.mobileLookSensitivity;
      // Reset mobile touch delta for next frame
      setTouchLookDelta({ x: 0, y: 0 });
    }

    // Reset accumulated mouse delta
    lookDelta.current.x = 0;
    lookDelta.current.y = 0;

    // Apply rotation
    yaw.current -= totalYawDelta;
    pitch.current -= totalPitchDelta;

    // Clamp pitch between approx -85° and +85° to prevent camera flipping
    const maxPitch = Math.PI / 2 - 0.05;
    pitch.current = Math.max(-maxPitch, Math.min(maxPitch, pitch.current));

    // Update camera rotation using YXZ Euler order
    camera.rotation.order = "YXZ";
    camera.rotation.y = yaw.current;
    camera.rotation.x = pitch.current;
    camera.rotation.z = 0;

    // 2. PROCESS MOVEMENT INPUTS
    // Forward / Backward / Strafe direction vectors on horizontal XZ plane
    const forwardDirection = new THREE.Vector3(0, 0, -1).applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      yaw.current
    );
    const rightDirection = new THREE.Vector3(1, 0, 0).applyAxisAngle(
      new THREE.Vector3(0, 1, 0),
      yaw.current
    );

    // Compute input intent from Keyboard (WASD) and Mobile Joystick
    let moveIntentX = 0; // Strafe right (+) / left (-)
    let moveIntentZ = 0; // Forward (+) / backward (-)

    if (keyboardInput.forward) moveIntentZ += 1;
    if (keyboardInput.backward) moveIntentZ -= 1;
    if (keyboardInput.right) moveIntentX += 1;
    if (keyboardInput.left) moveIntentX -= 1;

    // Add mobile joystick vector
    if (joystickInput.x !== 0 || joystickInput.y !== 0) {
      moveIntentX += joystickInput.x;
      moveIntentZ += joystickInput.y; // Positive Y is forward in our joystick
    }

    const inputVector = new THREE.Vector2(moveIntentX, moveIntentZ);
    if (inputVector.lengthSq() > 1) {
      inputVector.normalize();
    }

    // Compute target horizontal velocity
    const targetVelocity = new THREE.Vector3();
    targetVelocity.addScaledVector(
      forwardDirection,
      inputVector.y * MUSEUM_CONFIG.walkSpeed
    );
    targetVelocity.addScaledVector(
      rightDirection,
      inputVector.x * MUSEUM_CONFIG.walkSpeed
    );

    // Smooth acceleration & deceleration (damping)
    const damping = 12.0;
    velocity.current.lerp(targetVelocity, Math.min(damping * dt, 1.0));

    // Calculate displacement for this frame
    const moveStep = velocity.current.clone().multiplyScalar(dt);

    if (moveStep.lengthSq() > 0.000001) {
      const currentX = position.current.x;
      const currentZ = position.current.z;
      const targetX = currentX + moveStep.x;
      const targetZ = currentZ + moveStep.z;

      // 3. COLLISION RESOLUTION
      const resolved = resolveMovementWithCollision(
        currentX,
        currentZ,
        targetX,
        targetZ,
        MUSEUM_CONFIG.playerRadius
      );

      position.current.x = resolved.x;
      position.current.z = resolved.z;
    }

    // Maintain realistic human eye height
    position.current.y = MUSEUM_CONFIG.playerEyeHeight;

    // Update actual camera position
    camera.position.copy(position.current);
  });

  return <DesktopControls onLookDelta={handleDesktopLook} />;
}

