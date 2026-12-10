"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Museum application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#0d0f12] text-white flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-md w-full bg-[#16181d] border border-red-500/20 rounded-2xl p-8 md:p-10 shadow-2xl space-y-6">
        <div className="w-14 h-14 rounded-full border border-red-500/30 bg-red-950/40 flex items-center justify-center mx-auto text-red-400">
          <AlertTriangle className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-red-400 font-semibold">
            Unexpected Event
          </span>
          <h1 className="text-2xl md:text-3xl font-serif tracking-wide text-white">
            Exhibition Encountered an Issue
          </h1>
          <p className="text-xs text-neutral-400 font-light leading-relaxed max-w-xs mx-auto">
            {error.message || "An unexpected error occurred while rendering the virtual gallery."}
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <button
            onClick={() => reset()}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#c5a880] to-[#b3956c] hover:from-[#d1b791] hover:to-[#c5a880] text-[#0d0f12] text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-lg shadow-[#c5a880]/20 flex items-center justify-center space-x-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Reloading Scene</span>
          </button>

          <Link
            href="/"
            className="w-full py-3 px-6 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-mono tracking-widest uppercase transition-colors flex items-center justify-center space-x-2"
          >
            <Home className="w-3.5 h-3.5 text-[#c5a880]" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

