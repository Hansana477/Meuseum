"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, PlusCircle } from "lucide-react";
import { useMuseumStore } from "@/store/museumStore";

export function TopNav() {
  const isLocked = useMuseumStore((state) => state.isLocked);
  const selectedPhoto = useMuseumStore((state) => state.selectedPhoto);
  const isDedicationModalOpen = useMuseumStore(
    (state) => state.isDedicationModalOpen
  );

  // Hide top navigation if user is locked into 3D mouse look or inside a modal
  if (isLocked || selectedPhoto || isDedicationModalOpen) return null;

  return (
    <header className="fixed top-0 left-0 right-0 z-30 pointer-events-none p-4 md:p-6 transition-opacity duration-300">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand Monogram */}
        <div className="pointer-events-auto flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 shadow-lg">
          <div className="w-5 h-5 rounded-full bg-[#c5a880]/20 border border-[#c5a880]/50 flex items-center justify-center text-[#c5a880]">
            <Sparkles className="w-3 h-3" />
          </div>
          <span className="font-serif tracking-widest text-xs uppercase text-white font-medium">
            Our Museum
          </span>
        </div>

        {/* Action Link to Creator Studio */}
        <div className="pointer-events-auto">
          <Link
            href="/create"
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#c5a880]/90 to-[#b3956c]/90 hover:from-[#d1b791] hover:to-[#c5a880] text-[#0d0f12] text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-lg shadow-black/40 hover:shadow-[#c5a880]/25 flex items-center space-x-2"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Create a Museum</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

