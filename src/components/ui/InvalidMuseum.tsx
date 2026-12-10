"use client";

import React from "react";
import Link from "next/link";
import { Compass, ArrowRight, PlusCircle } from "lucide-react";

interface InvalidMuseumProps {
  id?: string;
}

export function InvalidMuseum({ id }: InvalidMuseumProps) {
  return (
    <div className="min-h-screen bg-[#0d0f12] text-white flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,168,128,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-md w-full bg-[#16181d] border border-white/10 rounded-2xl p-8 md:p-10 shadow-2xl space-y-6">
        {/* Emblem */}
        <div className="w-14 h-14 rounded-full border border-white/15 bg-white/5 flex items-center justify-center mx-auto text-[#c5a880]">
          <Compass className="w-6 h-6" />
        </div>

        {/* Title & Message */}
        <div className="space-y-2">
          <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#c5a880] font-semibold">
            Exhibition Not Found
          </span>
          <h1 className="text-2xl md:text-3xl font-serif tracking-wide text-white">
            Private Gallery Unavailable
          </h1>
          <p className="text-xs text-neutral-400 font-light leading-relaxed max-w-xs mx-auto">
            This private museum link does not exist, has expired, or the identifier is invalid.
          </p>
          {id && (
            <p className="text-[10px] text-neutral-500 font-mono pt-1">
              ID: {id}
            </p>
          )}
        </div>

        {/* Navigation Action Buttons */}
        <div className="space-y-3 pt-2">
          <Link
            href="/"
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#c5a880] to-[#b3956c] hover:from-[#d1b791] hover:to-[#c5a880] text-[#0d0f12] text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-lg shadow-[#c5a880]/20 flex items-center justify-center space-x-2"
          >
            <span>Visit Featured Museum</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/create"
            className="w-full py-3 px-6 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-mono tracking-widest uppercase transition-colors flex items-center justify-center space-x-2"
          >
            <PlusCircle className="w-3.5 h-3.5 text-[#c5a880]" />
            <span>Create a New Museum</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

