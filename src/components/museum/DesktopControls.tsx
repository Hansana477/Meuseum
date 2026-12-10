"use client";

import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { useMuseumStore } from "@/store/museumStore";

interface DesktopControlsProps {
  onLookDelta: (dx: number, dy: number) => void;
}

export function DesktopControls({ onLookDelta }: DesktopControlsProps) {
  const { gl } = useThree();
  const isEntered = useMuseumStore((state) => state.isEntered);
  const isLocked = useMuseumStore((state) => state.isLocked);
  const setIsLocked = useMuseumStore((state) => state.setIsLocked);
  const isMobile = useMuseumStore((state) => state.isMobile);

  const onLookDeltaRef = useRef(onLookDelta);
  onLookDeltaRef.current = onLookDelta;

  useEffect(() => {
    if (isMobile) return;

    const domElement = gl.domElement;

    const handleClick = () => {
      if (!isEntered) return;
      if (document.pointerLockElement !== domElement) {
        domElement.requestPointerLock();
      }
    };

    const handlePointerLockChange = () => {
      const locked = document.pointerLockElement === domElement;
      setIsLocked(locked);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (document.pointerLockElement !== domElement) return;
      onLookDeltaRef.current(e.movementX, e.movementY);
    };

    domElement.addEventListener("click", handleClick);
    document.addEventListener("pointerlockchange", handlePointerLockChange);
    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      domElement.removeEventListener("click", handleClick);
      document.removeEventListener("pointerlockchange", handlePointerLockChange);
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, [gl, isEntered, isMobile, setIsLocked]);

  return null;
}

