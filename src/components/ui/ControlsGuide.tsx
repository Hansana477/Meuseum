"use client";

import React, { useState } from "react";
import { useMuseumStore } from "@/store/museumStore";
import { MousePointer, Move, Info, X, ChevronUp } from "lucide-react";

export function ControlsGuide() {
  const isEntered = useMuseumStore((state) => state.isEntered);
  const isLocked = useMuseumStore((state) => state.isLocked);
  const isMobile = useMuseumStore((state) => state.isMobile);
  const [isMinimized, setIsMinimized] = useState(false);

  if (!isEntered) return null;

  return (
    <>
      {/* Center Subtle Reticle when Pointer Lock is active */}
      {!isMobile && isLocked && (
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-20">
          <div className="w-1.5 h-1.5 rounded-full bg-white/50 shadow-sm" />
        </div>
      )}

      {/* "Click to look around" Prompt for Desktop when not locked */}
      {!isMobile && !isLocked && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none animate-bounce">
          <div className="px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white/90 text-xs tracking-wider uppercase flex items-center space-x-2 shadow-lg">
            <MousePointer className="w-3.5 h-3.5 text-[#c5a880]" />
            <span>Click inside museum to activate mouse look</span>
          </div>
        </div>
      )}

      {/* Floating Controls HUD */}
      <div className="fixed bottom-6 right-6 z-30 pointer-events-auto">
        {isMinimized ? (
          <button
            onClick={() => setIsMinimized(false)}
            aria-label="Show controls guide"
            className="p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white/70 hover:text-white hover:bg-black/80 transition-all shadow-md"
          >
            <Info className="w-4 h-4 text-[#c5a880]" />
          </button>
        ) : (
          <div className="p-4 rounded-xl bg-black/70 backdrop-blur-md border border-white/15 text-white shadow-xl max-w-xs transition-all">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
              <span className="text-[11px] font-mono tracking-widest uppercase text-[#c5a880] font-semibold">
                Navigation Controls
              </span>
              <button
                onClick={() => setIsMinimized(true)}
                className="text-white/40 hover:text-white transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {isMobile ? (
              <div className="space-y-2 text-xs text-neutral-300">
                <div className="flex items-center space-x-2.5">
                  <span className="w-5 h-5 rounded-full border border-white/20 bg-white/10 flex items-center justify-center text-[10px] text-[#c5a880]">
                    🕹️
                  </span>
                  <span>
                    <strong>Left Joystick:</strong> Walk & Strafe
                  </span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <span className="w-5 h-5 rounded-full border border-white/20 bg-white/10 flex items-center justify-center text-[10px] text-[#c5a880]">
                    👆
                  </span>
                  <span>
                    <strong>Right Screen:</strong> Drag to look around
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-xs text-neutral-300">
                <div className="flex items-center space-x-2.5">
                  <div className="flex space-x-0.5">
                    <span className="px-1.5 py-0.5 rounded bg-white/15 border border-white/20 font-mono text-[10px]">
                      W
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-white/15 border border-white/20 font-mono text-[10px]">
                      A
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-white/15 border border-white/20 font-mono text-[10px]">
                      S
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-white/15 border border-white/20 font-mono text-[10px]">
                      D
                    </span>
                  </div>
                  <span>Walk forward / strafe</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <span className="px-2 py-0.5 rounded bg-white/15 border border-white/20 font-mono text-[10px]">
                    Mouse
                  </span>
                  <span>Look around 360°</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <span className="px-2 py-0.5 rounded bg-white/15 border border-white/20 font-mono text-[10px]">
                    ESC
                  </span>
                  <span>Release cursor</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}

