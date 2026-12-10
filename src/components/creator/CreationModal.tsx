"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Sparkles, ArrowRight, ExternalLink } from "lucide-react";

interface CreationModalProps {
  isOpen: boolean;
  isSubmitting: boolean;
  statusMessage: string;
  createdMuseumId: string | null;
  onClose: () => void;
}

export function CreationModal({
  isOpen,
  isSubmitting,
  statusMessage,
  createdMuseumId,
  onClose,
}: CreationModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const museumUrl = createdMuseumId ? `${origin}/museum/${createdMuseumId}` : "";

  const copyToClipboard = () => {
    if (!museumUrl) return;
    navigator.clipboard.writeText(museumUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 md:p-6 animate-fadeIn select-none">
      <div className="relative max-w-lg w-full bg-[#16181d] border border-white/15 rounded-2xl p-8 text-center shadow-2xl space-y-6">
        {isSubmitting ? (
          /* ============================================================== */
          /* 1. PROGRESS VIEW */
          /* ============================================================== */
          <div className="py-8 space-y-6">
            <div className="w-16 h-16 rounded-full border-2 border-[#c5a880] border-t-transparent animate-spin mx-auto" />
            <div className="space-y-2">
              <h3 className="text-xl font-serif text-white tracking-wide">
                Constructing Your Exhibition
              </h3>
              <p className="text-xs text-[#c5a880] font-mono tracking-wider animate-pulse">
                {statusMessage}
              </p>
            </div>
            <p className="text-xs text-neutral-400 font-light max-w-xs mx-auto">
              Please keep this window open while your photographs and dedication are uploaded.
            </p>
          </div>
        ) : (
          /* ============================================================== */
          /* 2. SUCCESS VIEW */
          /* ============================================================== */
          <div className="space-y-6 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-[#c5a880]/20 border border-[#c5a880]/50 flex items-center justify-center text-[#c5a880] mx-auto shadow-lg shadow-[#c5a880]/15">
              <Sparkles className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#c5a880] font-semibold">
                Exhibition Created
              </span>
              <h3 className="text-2xl font-serif text-white tracking-wide">
                Your 3D Museum is Ready
              </h3>
              <p className="text-xs text-neutral-300 font-light max-w-sm mx-auto leading-relaxed">
                Your photographs have been placed on the museum walls and the dedication plaque has been engraved.
              </p>
            </div>

            {/* Generated Private Link Box */}
            <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-2 text-left">
              <label className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block">
                Private Museum Share Link
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  readOnly
                  value={museumUrl}
                  className="flex-1 bg-transparent text-xs text-[#e4d5be] font-mono focus:outline-none select-all overflow-ellipsis"
                />
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white font-medium flex items-center space-x-1.5 transition-colors flex-shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 space-y-3">
              <Link
                href={`/museum/${createdMuseumId}`}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#c5a880] to-[#b3956c] hover:from-[#d1b791] hover:to-[#c5a880] text-[#0d0f12] text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-lg shadow-[#c5a880]/20 flex items-center justify-center space-x-2"
              >
                <span>Enter 3D Museum Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={onClose}
                className="text-xs text-neutral-400 hover:text-white transition-colors block mx-auto pt-1"
              >
                Close & Return to Studio
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

