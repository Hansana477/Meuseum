"use client";

import React, { useRef, useState } from "react";
import { Film, Upload, CheckCircle2, X } from "lucide-react";

interface VideoUploaderProps {
  videoFile?: File;
  videoUrl?: string;
  onFileChange: (file?: File) => void;
  onUrlChange: (url: string) => void;
}

export function VideoUploader({
  videoFile,
  videoUrl,
  onFileChange,
  onUrlChange,
}: VideoUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [tab, setTab] = useState<"file" | "url">("file");

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type.startsWith("video/")) {
        onFileChange(file);
      } else {
        alert("Please upload an MP4 or WebM video file.");
      }
    }
  };

  const removeFile = () => {
    onFileChange(undefined);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-serif text-white tracking-wide">
            Gallery Media Screen (Optional)
          </h3>
          <p className="text-xs text-neutral-400 font-light">
            An atmospheric video played on the 16:9 widescreen display inside the gallery lounge.
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex items-center rounded-lg bg-black/40 border border-white/10 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setTab("file")}
            className={`px-3 py-1 rounded-md transition-colors ${
              tab === "file" ? "bg-white/15 text-white" : "text-neutral-400 hover:text-white"
            }`}
          >
            Upload File
          </button>
          <button
            type="button"
            onClick={() => setTab("url")}
            className={`px-3 py-1 rounded-md transition-colors ${
              tab === "url" ? "bg-white/15 text-white" : "text-neutral-400 hover:text-white"
            }`}
          >
            Video URL
          </button>
        </div>
      </div>

      {tab === "file" ? (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,video/webm"
            onChange={handleFile}
            className="hidden"
          />

          {!videoFile ? (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-6 px-4 rounded-xl border border-dashed border-white/15 hover:border-white/30 bg-black/20 hover:bg-black/35 flex flex-col items-center justify-center space-y-2 text-xs text-neutral-400 transition-all"
            >
              <Film className="w-6 h-6 text-[#c5a880]" />
              <span className="font-medium text-neutral-200">
                Choose a short video (MP4 / WebM, max 25 MB)
              </span>
              <span className="text-neutral-500 text-[11px]">
                Ideal for atmospheric ambient clips, memories, or drone footage
              </span>
            </button>
          ) : (
            <div className="p-4 rounded-xl bg-black/40 border border-[#c5a880]/40 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="w-5 h-5 text-[#c5a880]" />
                <div>
                  <p className="text-xs font-medium text-white">{videoFile.name}</p>
                  <p className="text-[11px] text-neutral-400 font-mono">
                    {(videoFile.size / (1024 * 1024)).toFixed(1)} MB
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={removeFile}
                className="p-1.5 rounded-lg hover:bg-white/10 text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div>
          <input
            type="url"
            value={videoUrl || ""}
            onChange={(e) => onUrlChange(e.target.value)}
            placeholder="https://example.com/video.mp4"
            className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880] transition-colors"
          />
        </div>
      )}
    </div>
  );
}

