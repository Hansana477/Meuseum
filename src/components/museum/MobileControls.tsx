"use client";

import React, { useRef, useState, useEffect } from "react";
import { useMuseumStore } from "@/store/museumStore";

export function MobileControls() {
  const isEntered = useMuseumStore((state) => state.isEntered);
  const isMobile = useMuseumStore((state) => state.isMobile);
  const setJoystickInput = useMuseumStore((state) => state.setJoystickInput);
  const setTouchLookDelta = useMuseumStore((state) => state.setTouchLookDelta);

  // Joystick visual state
  const joystickBaseRef = useRef<HTMLDivElement>(null);
  const [knobPos, setKnobPos] = useState({ x: 0, y: 0 });
  const [isJoystickActive, setIsJoystickActive] = useState(false);
  const joystickTouchId = useRef<number | null>(null);
  const joystickCenter = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Touch Look tracking
  const lookTouchId = useRef<number | null>(null);
  const lastLookPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const maxRadius = 45; // Max knob distance from center in px

  // Handle Joystick Touch Events
  const handleJoystickTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (joystickTouchId.current !== null) return;

    const touch = e.changedTouches[0];
    joystickTouchId.current = touch.identifier;
    setIsJoystickActive(true);

    if (joystickBaseRef.current) {
      const rect = joystickBaseRef.current.getBoundingClientRect();
      joystickCenter.current = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
  };

  const handleJoystickTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (joystickTouchId.current === null) return;

    for (let i = 0; i < e.changedTouches.length; i++) {
      const touch = e.changedTouches[i];
      if (touch.identifier === joystickTouchId.current) {
        const dx = touch.clientX - joystickCenter.current.x;
        const dy = touch.clientY - joystickCenter.current.y;
        const distance = Math.hypot(dx, dy);

        let clampedX = dx;
        let clampedY = dy;

        if (distance > maxRadius) {
          clampedX = (dx / distance) * maxRadius;
          clampedY = (dy / distance) * maxRadius;
        }

        setKnobPos({ x: clampedX, y: clampedY });

        // Forward is negative Y in screen coordinates, so invert dy
        const normalizedX = clampedX / maxRadius;
        const normalizedY = -clampedY / maxRadius;

        setJoystickInput({ x: normalizedX, y: normalizedY });
        break;
      }
    }
  };

  const handleJoystickTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    e.stopPropagation();
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === joystickTouchId.current) {
        joystickTouchId.current = null;
        setIsJoystickActive(false);
        setKnobPos({ x: 0, y: 0 });
        setJoystickInput({ x: 0, y: 0 });
        break;
      }
    }
  };

  // Handle Touch Look Drag on Right Area
  const handleLookTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (lookTouchId.current !== null) return;
    const touch = e.changedTouches[0];
    lookTouchId.current = touch.identifier;
    lastLookPos.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleLookTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (lookTouchId.current === null) return;

    for (let i = 0; i < e.changedTouches.length; i++) {
      const touch = e.changedTouches[i];
      if (touch.identifier === lookTouchId.current) {
        const dx = touch.clientX - lastLookPos.current.x;
        const dy = touch.clientY - lastLookPos.current.y;

        setTouchLookDelta({ x: dx, y: dy });

        lastLookPos.current = { x: touch.clientX, y: touch.clientY };
        break;
      }
    }
  };

  const handleLookTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === lookTouchId.current) {
        lookTouchId.current = null;
        setTouchLookDelta({ x: 0, y: 0 });
        break;
      }
    }
  };

  if (!isEntered || !isMobile) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30 select-none touch-none overflow-hidden"
      style={{ touchAction: "none" }}
    >
      {/* LEFT AREA: Virtual Joystick Zone */}
      <div
        className="absolute left-6 bottom-8 w-36 h-36 pointer-events-auto flex items-center justify-center"
        onTouchStart={handleJoystickTouchStart}
        onTouchMove={handleJoystickTouchMove}
        onTouchEnd={handleJoystickTouchEnd}
        onTouchCancel={handleJoystickTouchEnd}
      >
        {/* Joystick Base Outer Ring */}
        <div
          ref={joystickBaseRef}
          className={`relative w-28 h-28 rounded-full border border-white/30 backdrop-blur-md transition-colors ${
            isJoystickActive ? "bg-white/15 border-white/50" : "bg-black/25"
          } flex items-center justify-center shadow-lg`}
        >
          {/* Inner Directional Crosshair Marks */}
          <div className="absolute w-2 h-0.5 bg-white/30 left-2" />
          <div className="absolute w-2 h-0.5 bg-white/30 right-2" />
          <div className="absolute h-2 w-0.5 bg-white/30 top-2" />
          <div className="absolute h-2 w-0.5 bg-white/30 bottom-2" />

          {/* Dynamic Knob */}
          <div
            className="w-12 h-12 rounded-full bg-white/80 shadow-md border border-white/40 transform transition-transform"
            style={{
              transform: `translate(${knobPos.x}px, ${knobPos.y}px)`,
            }}
          />
        </div>
      </div>

      {/* RIGHT AREA: Touch Look Surface (Covers right 55% of the screen) */}
      <div
        className="absolute right-0 top-0 w-[55%] h-full pointer-events-auto"
        onTouchStart={handleLookTouchStart}
        onTouchMove={handleLookTouchMove}
        onTouchEnd={handleLookTouchEnd}
        onTouchCancel={handleLookTouchEnd}
      >
        {/* Subtle touch-look guide hint on initial enter */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-30 text-white text-xs font-light tracking-widest uppercase pointer-events-none text-right">
          Drag to look ⟳
        </div>
      </div>
    </div>
  );
}

