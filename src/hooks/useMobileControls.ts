"use client";

import { useEffect } from "react";
import { useMuseumStore } from "@/store/museumStore";

export function useMobileControls() {
  const setIsMobile = useMuseumStore((state) => state.setIsMobile);

  useEffect(() => {
    const checkMobile = () => {
      const isTouch =
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        window.innerWidth <= 768;
      setIsMobile(isTouch);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [setIsMobile]);
}

