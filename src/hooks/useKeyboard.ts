"use client";

import { useEffect } from "react";
import { useMuseumStore } from "@/store/museumStore";

export function useKeyboard() {
  const setKeyboardInput = useMuseumStore((state) => state.setKeyboardInput);
  const isEntered = useMuseumStore((state) => state.isEntered);

  useEffect(() => {
    if (!isEntered) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is focused on an input element
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      switch (e.code) {
        case "KeyW":
        case "ArrowUp":
          setKeyboardInput({ forward: true });
          break;
        case "KeyS":
        case "ArrowDown":
          setKeyboardInput({ backward: true });
          break;
        case "KeyA":
        case "ArrowLeft":
          setKeyboardInput({ left: true });
          break;
        case "KeyD":
        case "ArrowRight":
          setKeyboardInput({ right: true });
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case "KeyW":
        case "ArrowUp":
          setKeyboardInput({ forward: false });
          break;
        case "KeyS":
        case "ArrowDown":
          setKeyboardInput({ backward: false });
          break;
        case "KeyA":
        case "ArrowLeft":
          setKeyboardInput({ left: false });
          break;
        case "KeyD":
        case "ArrowRight":
          setKeyboardInput({ right: false });
          break;
      }
    };

    // When window loses focus, reset all keys
    const handleBlur = () => {
      setKeyboardInput({
        forward: false,
        backward: false,
        left: false,
        right: false,
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, [isEntered, setKeyboardInput]);
}

