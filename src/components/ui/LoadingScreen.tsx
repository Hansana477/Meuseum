"use client";

import React from "react";
import { useMuseumStore } from "@/store/museumStore";
import { Sparkles, ArrowRight } from "lucide-react";

export function LoadingScreen() {
  const isLoaded = useMuseumStore((state) => state.isLoaded);
  const isEntered = useMuseumStore((state) => state.isEntered);
  const setIsEntered = useMuseumStore((state) => state.setIsEntered);
  const loadingProgress = useMuseumStore((state) => state.loadingProgress);
  const dedication = useMuseumStore((state) => state.dedication);

  if (isEntered) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d0f12] text-[#f7f6f2] p-6 transition-opacity duration-1000">
      {/* Background Architectural Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,168,128,0.12)_0%,transparent_70%)] pointer-events-none" />

      {/* Main Content Card */}
      <div className="relative z-10 max-w-md w-full flex flex-col items-center text-center space-y-8">
        {/* Emblem / Monogram */}
        <div className="w-14 h-14 rounded-full border border-[#c5a880]/40 flex items-center justify-center bg-[#181a1f]/80 backdrop-blur-sm shadow-xl">
          <Sparkles className="w-6 h-6 text-[#c5a880]" />
        </div>

        {/* Title */}
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-[0.35em] text-[#c5a880] font-medium">
            Exhibition for {dedication.recipientName}
          </span>
          <h1 className="text-3xl md:text-4xl font-serif tracking-wide text-white">
            {dedication.title}
          </h1>
          <p className="text-xs text-neutral-400 font-serif italic tracking-wide max-w-xs mx-auto">
            {dedication.signature}
          </p>
        </div>

        {/* Loading Bar & Enter Button */}
        <div className="w-full space-y-4 pt-4">
          {!isLoaded ? (
            <div className="space-y-3">
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#c5a880] to-[#e4d5be] transition-all duration-300 ease-out"
                  style={{ width: `${Math.max(loadingProgress, 12)}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-xs text-neutral-500 font-mono">
                <span>PREPARING ENVIRONMENT</span>
                <span>{loadingProgress}%</span>
              </div>
            </div>
          ) : (
            <div className="space-y-3 w-full">
              <button
                onClick={() => setIsEntered(true)}
                className="group w-full py-3.5 px-6 rounded-lg bg-gradient-to-r from-[#c5a880] to-[#b3956c] hover:from-[#d1b791] hover:to-[#c5a880] text-[#0d0f12] font-medium text-sm tracking-widest uppercase transition-all duration-300 shadow-lg shadow-[#c5a880]/20 hover:shadow-[#c5a880]/35 flex items-center justify-center space-x-2"
              >
                <span>Enter Exhibition</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="/create"
                className="w-full py-2.5 px-4 rounded-lg bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-xs font-mono tracking-widest uppercase transition-colors flex items-center justify-center space-x-1.5 border border-white/10"
              >
                <span>Create Your Own Museum</span>
              </a>
            </div>
          )}
        </div>

        {/* Quiet Footnote */}
        <div className="text-[11px] text-neutral-500 tracking-wider">
          Best experienced with sound and full screen
        </div>
      </div>
    </div>
  );
}

