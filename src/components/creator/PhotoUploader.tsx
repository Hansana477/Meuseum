"use client";

import React, { useState, useRef } from "react";
import { StagedPhoto } from "@/types/creator";
import { optimizeImage } from "@/lib/imageOptimizer";
import { PhotoItemCard } from "./PhotoItemCard";
import { UploadCloud, Image as ImageIcon, AlertCircle } from "lucide-react";

interface PhotoUploaderProps {
  photos: StagedPhoto[];
  onChange: (photos: StagedPhoto[]) => void;
}

export function PhotoUploader({ photos, onChange }: PhotoUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFiles = async (files: FileList | File[]) => {
    setErrorMessage(null);
    setIsProcessing(true);

    const newPhotos: StagedPhoto[] = [];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        // Client-side image compression & dimension optimization
        const result = await optimizeImage(file);

        // Derive title from filename
        const rawName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
        const title = rawName.charAt(0).toUpperCase() + rawName.slice(1);

        newPhotos.push({
          id: `staged-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          file: result.file,
          previewUrl: result.previewUrl,
          title,
          subtitle: "",
          date: "",
          description: "",
          orientation: result.orientation,
          isCenterpiece: false,
          originalSize: result.originalSize,
          compressedSize: result.compressedSize,
        });
      }

      // If no centerpiece currently exists, mark the first one as centerpiece
      const updatedList = [...photos, ...newPhotos];
      if (!updatedList.some((p) => p.isCenterpiece) && updatedList.length > 0) {
        updatedList[0].isCenterpiece = true;
      }

      onChange(updatedList);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to process images.";
      setErrorMessage(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  const handleUpdate = (id: string, updates: Partial<StagedPhoto>) => {
    onChange(
      photos.map((photo) => (photo.id === id ? { ...photo, ...updates } : photo))
    );
  };

  const handleRemove = (id: string) => {
    const filtered = photos.filter((p) => p.id !== id);
    // If the removed photo was centerpiece, assign centerpiece to the first available photo
    if (photos.find((p) => p.id === id)?.isCenterpiece && filtered.length > 0) {
      filtered[0].isCenterpiece = true;
    }
    onChange(filtered);
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const nextList = [...photos];
    const temp = nextList[index];
    nextList[index] = nextList[index - 1];
    nextList[index - 1] = temp;
    onChange(nextList);
  };

  const handleMoveDown = (index: number) => {
    if (index === photos.length - 1) return;
    const nextList = [...photos];
    const temp = nextList[index];
    nextList[index] = nextList[index + 1];
    nextList[index + 1] = temp;
    onChange(nextList);
  };

  const handleSetCenterpiece = (id: string) => {
    onChange(
      photos.map((photo) => ({
        ...photo,
        isCenterpiece: photo.id === id,
      }))
    );
  };

  return (
    <div className="space-y-6">
      {/* Header & Count */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-serif text-white tracking-wide">
            Exhibition Photographs
          </h3>
          <p className="text-xs text-neutral-400 font-light">
            Upload 6 to 20 photographs. Images are automatically compressed before upload.
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#c5a880]">
            {photos.length} / 20 Uploaded
          </span>
        </div>
      </div>

      {/* Drag & Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
          isDragging
            ? "border-[#c5a880] bg-[#c5a880]/10"
            : "border-white/15 bg-black/25 hover:border-white/30 hover:bg-black/40"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#c5a880]">
            {isProcessing ? (
              <div className="w-5 h-5 border-2 border-[#c5a880] border-t-transparent rounded-full animate-spin" />
            ) : (
              <UploadCloud className="w-6 h-6" />
            )}
          </div>

          <div className="space-y-1">
            <p className="text-sm text-neutral-200 font-medium">
              {isProcessing
                ? "Optimizing and compressing images..."
                : "Drop your photographs here, or browse files"}
            </p>
            <p className="text-xs text-neutral-500">
              Supports JPEG, PNG, WebP up to 25 MB per file
            </p>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {errorMessage && (
        <div className="p-3 rounded-lg bg-red-950/60 border border-red-500/30 text-red-200 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-400" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Uploaded Photograph Cards List */}
      {photos.length > 0 && (
        <div className="space-y-3 pt-2">
          {photos.map((photo, index) => (
            <PhotoItemCard
              key={photo.id}
              photo={photo}
              index={index}
              total={photos.length}
              onUpdate={handleUpdate}
              onRemove={handleRemove}
              onMoveUp={handleMoveUp}
              onMoveDown={handleMoveDown}
              onSetCenterpiece={handleSetCenterpiece}
            />
          ))}
        </div>
      )}
    </div>
  );
}

