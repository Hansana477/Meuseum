"use client";

import React from "react";
import { StagedPhoto } from "@/types/creator";
import {
  Sparkles,
  Trash2,
  ChevronUp,
  ChevronDown,
  Calendar,
  Image as ImageIcon,
} from "lucide-react";

interface PhotoItemCardProps {
  photo: StagedPhoto;
  index: number;
  total: number;
  onUpdate: (id: string, updates: Partial<StagedPhoto>) => void;
  onRemove: (id: string) => void;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
  onSetCenterpiece: (id: string) => void;
}

export function PhotoItemCard({
  photo,
  index,
  total,
  onUpdate,
  onRemove,
  onMoveUp,
  onMoveDown,
  onSetCenterpiece,
}: PhotoItemCardProps) {
  const savingsPercent = Math.round(
    ((photo.originalSize - photo.compressedSize) / photo.originalSize) * 100
  );
  const sizeMb = (photo.compressedSize / 1024).toFixed(0);

  return (
    <div
      className={`relative p-4 rounded-xl border transition-all ${
        photo.isCenterpiece
          ? "bg-[#1f1c18] border-[#c5a880] shadow-lg shadow-[#c5a880]/10"
          : "bg-[#16181d] border-white/10 hover:border-white/20"
      }`}
    >
      <div className="flex flex-col md:flex-row gap-4 items-start">
        {/* Left: Thumbnail & Badges */}
        <div className="relative w-full md:w-36 h-36 flex-shrink-0 bg-black/40 rounded-lg overflow-hidden border border-white/10 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo.previewUrl}
            alt={photo.title}
            className="w-full h-full object-cover"
          />

          {/* Orientation Badge */}
          <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-md text-[10px] text-white/90 uppercase tracking-wider font-mono">
            {photo.orientation}
          </span>

          {/* Savings Badge */}
          {savingsPercent > 0 && (
            <span className="absolute bottom-2 left-2 px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-[9px] text-emerald-300 font-mono">
              -{savingsPercent}% ({sizeMb} KB)
            </span>
          )}
        </div>

        {/* Center: Metadata Inputs */}
        <div className="flex-1 w-full space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono text-neutral-400">
              Artwork #{index + 1} of {total}
            </span>

            {/* Centerpiece Selector Button */}
            <button
              type="button"
              onClick={() => onSetCenterpiece(photo.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase transition-all flex items-center space-x-1.5 ${
                photo.isCenterpiece
                  ? "bg-[#c5a880] text-[#0d0f12] shadow-md shadow-[#c5a880]/20 font-semibold"
                  : "bg-white/5 border border-white/15 text-neutral-300 hover:border-[#c5a880]/60 hover:text-[#c5a880]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {photo.isCenterpiece ? "Grand Centerpiece" : "Make Centerpiece"}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] font-mono text-neutral-400 mb-1">
                Photograph Title *
              </label>
              <input
                type="text"
                value={photo.title}
                onChange={(e) => onUpdate(photo.id, { title: e.target.value })}
                placeholder="e.g. Sunset in Amalfi"
                className="w-full px-3 py-1.5 bg-black/40 border border-white/10 rounded-lg text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-neutral-400 mb-1">
                Subtitle / Location
              </label>
              <input
                type="text"
                value={photo.subtitle}
                onChange={(e) =>
                  onUpdate(photo.id, { subtitle: e.target.value })
                }
                placeholder="e.g. Italy, Coastline"
                className="w-full px-3 py-1.5 bg-black/40 border border-white/10 rounded-lg text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="sm:col-span-1">
              <label className="block text-[11px] font-mono text-neutral-400 mb-1">
                Date / Year
              </label>
              <input
                type="text"
                value={photo.date}
                onChange={(e) => onUpdate(photo.id, { date: e.target.value })}
                placeholder="e.g. Summer 2023"
                className="w-full px-3 py-1.5 bg-black/40 border border-white/10 rounded-lg text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-mono text-neutral-400 mb-1">
                Curator Note / Story
              </label>
              <input
                type="text"
                value={photo.description}
                onChange={(e) =>
                  onUpdate(photo.id, { description: e.target.value })
                }
                placeholder="A special memory from that day..."
                className="w-full px-3 py-1.5 bg-black/40 border border-white/10 rounded-lg text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
              />
            </div>
          </div>
        </div>

        {/* Right: Actions (Order & Delete) */}
        <div className="flex md:flex-col items-center justify-end gap-1.5 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-white/10">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => onMoveUp(index)}
            aria-label="Move photograph earlier in exhibition"
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white disabled:opacity-25 disabled:pointer-events-none transition-colors"
          >
            <ChevronUp className="w-4 h-4" />
          </button>

          <button
            type="button"
            disabled={index === total - 1}
            onClick={() => onMoveDown(index)}
            aria-label="Move photograph later in exhibition"
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-400 hover:text-white disabled:opacity-25 disabled:pointer-events-none transition-colors"
          >
            <ChevronDown className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onRemove(photo.id)}
            aria-label="Remove photograph"
            className="p-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-400 hover:text-red-200 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

