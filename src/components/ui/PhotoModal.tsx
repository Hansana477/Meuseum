"use client";

import React, { useEffect, useCallback } from "react";
import { useMuseumStore } from "@/store/museumStore";
import { X, ChevronLeft, ChevronRight, Calendar, Sparkles } from "lucide-react";

export function PhotoModal() {
  const selectedPhoto = useMuseumStore((state) => state.selectedPhoto);
  const setSelectedPhoto = useMuseumStore((state) => state.setSelectedPhoto);
  const nextPhoto = useMuseumStore((state) => state.nextPhoto);
  const prevPhoto = useMuseumStore((state) => state.prevPhoto);
  const photos = useMuseumStore((state) => state.photos);

  const currentIndex = selectedPhoto
    ? photos.findIndex((p) => p.id === selectedPhoto.id)
    : -1;

  const handleClose = useCallback(() => {
    setSelectedPhoto(null);
  }, [setSelectedPhoto]);

  // Keyboard navigation within the modal (Left, Right, ESC)
  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      } else if (e.key === "ArrowRight") {
        nextPhoto();
      } else if (e.key === "ArrowLeft") {
        prevPhoto();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto, handleClose, nextPhoto, prevPhoto]);

  if (!selectedPhoto) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4 md:p-8 animate-fadeIn select-none"
      onClick={handleClose}
    >
      {/* Modal Container */}
      <div
        className="relative max-w-5xl w-full max-h-[90vh] bg-[#121418] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          aria-label="Close photograph view"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-white/20 text-white/80 hover:text-white transition-all backdrop-blur-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Previous Button */}
        <button
          onClick={prevPhoto}
          aria-label="Previous photograph"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/60 hover:bg-white/20 text-white/80 hover:text-white transition-all backdrop-blur-md hidden md:flex items-center justify-center"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Next Button */}
        <button
          onClick={nextPhoto}
          aria-label="Next photograph"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/60 hover:bg-white/20 text-white/80 hover:text-white transition-all backdrop-blur-md hidden md:flex items-center justify-center"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* LEFT / CENTER: Enlarged Photograph with Proper Aspect Ratio */}
        <div className="relative flex-1 bg-black/40 flex items-center justify-center p-4 md:p-8 min-h-[300px] md:min-h-[500px]">
          <div className="relative max-h-[70vh] max-w-full flex items-center justify-center shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedPhoto.url}
              alt={selectedPhoto.title}
              className="max-h-[70vh] max-w-full object-contain rounded-lg shadow-2xl border border-white/10"
            />
          </div>
        </div>

        {/* RIGHT / BOTTOM: Photograph Information Panel */}
        <div className="w-full md:w-80 p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 bg-[#16181d]">
          <div className="space-y-6">
            {/* Index & Badge */}
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-[#c5a880] tracking-widest uppercase">
                Exhibition No. {currentIndex + 1} / {photos.length}
              </span>
              {selectedPhoto.isCenterpiece && (
                <span className="px-2 py-0.5 rounded-full bg-[#c5a880]/20 text-[#c5a880] border border-[#c5a880]/40 text-[10px] uppercase tracking-wider flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 mr-1 inline" /> Centerpiece
                </span>
              )}
            </div>

            {/* Title & Subtitle */}
            <div className="space-y-2">
              <h2 className="text-2xl font-serif text-white tracking-wide leading-snug">
                {selectedPhoto.title}
              </h2>
              {selectedPhoto.subtitle && (
                <p className="text-sm text-[#c5a880] font-light">
                  {selectedPhoto.subtitle}
                </p>
              )}
            </div>

            {/* Date */}
            {selectedPhoto.date && (
              <div className="flex items-center space-x-2 text-xs text-neutral-400">
                <Calendar className="w-3.5 h-3.5 text-[#c5a880]" />
                <span>{selectedPhoto.date}</span>
              </div>
            )}

            {/* Curated Description */}
            {selectedPhoto.description && (
              <div className="pt-2 border-t border-white/10">
                <p className="text-xs text-neutral-300 font-light leading-relaxed">
                  {selectedPhoto.description}
                </p>
              </div>
            )}
          </div>

          {/* Mobile Navigation Controls & Back Button */}
          <div className="pt-6 space-y-3">
            <div className="flex items-center justify-between md:hidden pb-2">
              <button
                onClick={prevPhoto}
                className="flex items-center space-x-1 text-xs text-neutral-300 hover:text-white"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                onClick={nextPhoto}
                className="flex items-center space-x-1 text-xs text-neutral-300 hover:text-white"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleClose}
              className="w-full py-2.5 px-4 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium tracking-wider uppercase transition-colors"
            >
              Resume Exhibition
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

