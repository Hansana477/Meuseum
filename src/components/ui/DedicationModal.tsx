"use client";

import React, { useEffect, useCallback } from "react";
import { useMuseumStore } from "@/store/museumStore";
import { X, Heart, Sparkles, Feather } from "lucide-react";

export function DedicationModal() {
  const dedication = useMuseumStore((state) => state.dedication);
  const isDedicationModalOpen = useMuseumStore(
    (state) => state.isDedicationModalOpen
  );
  const setIsDedicationModalOpen = useMuseumStore(
    (state) => state.setIsDedicationModalOpen
  );

  const handleClose = useCallback(() => {
    setIsDedicationModalOpen(false);
  }, [setIsDedicationModalOpen]);

  // Close with Escape key
  useEffect(() => {
    if (!isDedicationModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDedicationModalOpen, handleClose]);

  if (!isDedicationModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 md:p-6 animate-fadeIn select-none"
      onClick={handleClose}
    >
      {/* Plaque Card Container */}
      <div
        className="relative max-w-xl w-full bg-gradient-to-b from-[#1c1916] via-[#161412] to-[#121110] border-2 border-[#c5a880]/50 rounded-2xl p-8 md:p-12 text-center shadow-2xl shadow-black/80 flex flex-col items-center space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close dedication view"
          className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Decorative Golden Emblem */}
        <div className="w-12 h-12 rounded-full border border-[#c5a880]/40 flex items-center justify-center bg-[#25201b] shadow-inner">
          <Heart className="w-5 h-5 text-[#c5a880] fill-[#c5a880]/20" />
        </div>

        {/* Header Ribbon */}
        <div className="space-y-1">
          <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#c5a880] font-medium">
            Exhibition Dedication
          </span>
          <h3 className="text-xl md:text-2xl font-serif text-[#e4d5be] tracking-wide">
            {dedication.title}
          </h3>
        </div>

        {/* Recipient Headline */}
        <div className="py-1">
          <h2 className="text-3xl md:text-4xl font-serif italic text-white font-normal">
            For {dedication.recipientName}
          </h2>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#c5a880]/70 to-transparent mx-auto mt-3" />
        </div>

        {/* Heartfelt Dedication Message */}
        <p className="text-sm md:text-base text-neutral-300 font-serif leading-relaxed max-w-md mx-auto italic font-light">
          &ldquo;{dedication.message}&rdquo;
        </p>

        {/* Signature & Date */}
        <div className="pt-4 border-t border-[#c5a880]/20 w-full space-y-1">
          <p className="text-base font-serif italic text-[#c5a880]">
            {dedication.signature}
          </p>
          {dedication.date && (
            <p className="text-xs text-neutral-500 font-sans tracking-widest uppercase">
              {dedication.date}
            </p>
          )}
        </div>

        {/* Button to resume walk */}
        <div className="pt-2 w-full">
          <button
            onClick={handleClose}
            className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-[#c5a880] to-[#b3956c] hover:from-[#d1b791] hover:to-[#c5a880] text-[#0d0f12] text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-lg shadow-[#c5a880]/20"
          >
            Enter & Explore Exhibition
          </button>
        </div>
      </div>
    </div>
  );
}

