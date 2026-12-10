"use client";

import React, { useState } from "react";
import Link from "next/link";
import { StagedPhoto } from "@/types/creator";
import { DedicationForm } from "@/components/creator/DedicationForm";
import { PhotoUploader } from "@/components/creator/PhotoUploader";
import { VideoUploader } from "@/components/creator/VideoUploader";
import { CreationModal } from "@/components/creator/CreationModal";
import {
  uploadMuseumPhoto,
  uploadMuseumVideo,
  createMuseumInDatabase,
} from "@/lib/supabase/service";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { PhotoData } from "@/types/museum";
import {
  Sparkles,
  ArrowLeft,
  AlertCircle,
  Database,
  ArrowRight,
  ShieldCheck,
  Key,
} from "lucide-react";

export default function CreateMuseumPage() {
  // Form State
  const [recipientName, setRecipientName] = useState("");
  const [museumTitle, setMuseumTitle] = useState("");
  const [dedicationMessage, setDedicationMessage] = useState("");
  const [signature, setSignature] = useState("");
  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })
  );
  const [photos, setPhotos] = useState<StagedPhoto[]>([]);
  const [videoFile, setVideoFile] = useState<File | undefined>();
  const [videoUrl, setVideoUrl] = useState<string>("");

  // Submission & Modal State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [createdId, setCreatedId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const supabaseReady = isSupabaseConfigured();

  // Quick Pre-fill with sample template for convenience
  const handleLoadSample = () => {
    setRecipientName("Emma");
    setMuseumTitle("A Museum of Memories");
    setDedicationMessage(
      "Every photograph tells a story, and every story reminds me of something special. May this gallery stand as a celebration of the moments, the laughter, and the journeys we cherish forever."
    );
    setSignature("With love, Forever & Always");
    setDate("November 2024");
  };

  const handleDedicationChange = (field: string, value: string) => {
    if (field === "recipientName") setRecipientName(value);
    if (field === "museumTitle") setMuseumTitle(value);
    if (field === "dedicationMessage") setDedicationMessage(value);
    if (field === "signature") setSignature(value);
    if (field === "date") setDate(value);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setFormError(null);

    // Ensure Supabase is configured
    if (!supabaseReady) {
      setFormError(
        "Supabase credentials not found. Please create a .env.local file in the project root with your NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to connect Supabase."
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Validation
    if (!recipientName.trim()) {
      setFormError("Please enter the recipient's name in the Exhibition Dedication section.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!museumTitle.trim()) {
      setFormError("Please provide a title for the museum in the Exhibition Dedication section.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!dedicationMessage.trim()) {
      setFormError("Please write a personal dedication message.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!signature.trim()) {
      setFormError("Please enter your closing signature.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (photos.length < 1) {
      setFormError("Please upload at least one photograph for the exhibition.");
      return;
    }

    setIsSubmitting(true);
    setIsModalOpen(true);
    const museumId = crypto.randomUUID();

    try {
      // 1. Upload Photos to Supabase Storage (museum-media)
      const uploadedPhotos: PhotoData[] = [];
      for (let i = 0; i < photos.length; i++) {
        const photo = photos[i];
        setStatusMessage(
          `Uploading to Supabase Storage (${i + 1}/${photos.length}): "${photo.title}"...`
        );

        const photoId = `photo-${i + 1}`;
        const finalUrl = await uploadMuseumPhoto(museumId, photo.file, photoId);

        uploadedPhotos.push({
          id: photoId,
          url: finalUrl,
          title: photo.title,
          subtitle: photo.subtitle || undefined,
          date: photo.date || undefined,
          description: photo.description || undefined,
          orientation: photo.orientation,
          isCenterpiece: photo.isCenterpiece,
        });
      }

      // 2. Upload Optional Video to Supabase Storage
      let finalVideoUrl = videoUrl;
      if (videoFile) {
        setStatusMessage("Uploading exhibition video to Supabase Storage...");
        finalVideoUrl = await uploadMuseumVideo(museumId, videoFile);
      }

      // 3. Register Museum in Supabase PostgreSQL database
      setStatusMessage("Saving exhibition record to Supabase database...");
      const saveResult = await createMuseumInDatabase({
        id: museumId,
        recipientName,
        museumTitle,
        dedicationMessage,
        signature,
        date,
        photos: uploadedPhotos,
        videoUrl: finalVideoUrl,
      });

      setCreatedId(saveResult.id);
      setIsSubmitting(false);
    } catch (err: unknown) {
      console.error("Supabase creation error:", err);
      setIsSubmitting(false);
      setIsModalOpen(false);
      setFormError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred while saving to Supabase."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0f12] text-[#f7f6f2] flex flex-col selection:bg-[#c5a880]/30 selection:text-white">
      {/* Top Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#0d0f12]/90 backdrop-blur-md border-b border-white/10 px-4 md:px-6 py-3.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Return to Gallery</span>
          </Link>

          <div className="flex items-center space-x-2.5">
            <span
              className={`text-[10px] font-mono px-2.5 py-1 rounded-full flex items-center space-x-1.5 border ${
                supabaseReady
                  ? "bg-emerald-950/60 border-emerald-500/40 text-emerald-300"
                  : "bg-amber-950/60 border-amber-500/40 text-amber-300"
              }`}
            >
              <Database className="w-3 h-3" />
              <span>
                {supabaseReady ? "Supabase Connected" : "Supabase Not Connected"}
              </span>
            </span>

            <button
              type="button"
              onClick={handleLoadSample}
              className="px-2.5 py-1 rounded-full text-xs font-mono text-[#c5a880] border border-[#c5a880]/30 hover:bg-[#c5a880]/10 transition-colors"
            >
              Sample Fill
            </button>

            {/* Quick Header Create Action */}
            <button
              type="button"
              onClick={() => handleSubmit()}
              disabled={isSubmitting}
              className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#c5a880] to-[#b3956c] hover:from-[#d1b791] hover:to-[#c5a880] text-[#0d0f12] text-xs font-semibold tracking-wider uppercase transition-all shadow-md shadow-[#c5a880]/20 flex items-center space-x-1.5 disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Create Museum</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio Body */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 md:px-6 py-10 space-y-10 pb-32">
        {/* Title Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#c5a880] text-xs font-mono tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curator Studio</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif tracking-wide text-white">
            Curate a Personalized Museum
          </h1>
          <p className="text-sm md:text-base text-neutral-400 font-light max-w-lg mx-auto leading-relaxed">
            Craft a meaningful 3D exhibition. Add your photographs, compose a heartfelt dedication, and save your exhibition to Supabase.
          </p>
        </div>

        {/* Supabase Connection Alert if missing */}
        {!supabaseReady && (
          <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/30 text-amber-200 text-xs space-y-2">
            <div className="flex items-center space-x-2 font-semibold">
              <Key className="w-4 h-4 text-amber-400" />
              <span>Connect Your Supabase Project</span>
            </div>
            <p className="text-neutral-300 leading-relaxed">
              To save your museum, add your Supabase credentials into a <code className="px-1.5 py-0.5 rounded bg-black/50 text-amber-300 font-mono">.env.local</code> file in your project:
            </p>
            <pre className="p-3 rounded-lg bg-black/60 border border-white/10 font-mono text-[11px] text-neutral-200 overflow-x-auto">
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
            </pre>
          </div>
        )}

        {/* Creator Form */}
        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Form Error Banner */}
          {formError && (
            <div className="p-4 rounded-xl bg-red-950/70 border border-red-500/40 text-red-200 text-xs flex items-center space-x-2.5">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-400" />
              <span>{formError}</span>
            </div>
          )}

          {/* Section 1: Dedication */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#14161a] border border-white/10 shadow-xl space-y-6">
            <DedicationForm
              recipientName={recipientName}
              museumTitle={museumTitle}
              dedicationMessage={dedicationMessage}
              signature={signature}
              date={date}
              onChange={handleDedicationChange}
            />
          </section>

          {/* Section 2: Photo Exhibition */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#14161a] border border-white/10 shadow-xl space-y-6">
            <PhotoUploader photos={photos} onChange={setPhotos} />
          </section>

          {/* Section 3: Optional Video */}
          <section className="p-6 md:p-8 rounded-2xl bg-[#14161a] border border-white/10 shadow-xl space-y-6">
            <VideoUploader
              videoFile={videoFile}
              videoUrl={videoUrl}
              onFileChange={setVideoFile}
              onUrlChange={setVideoUrl}
            />
          </section>

          {/* Section 4: Main Bottom Submission Button */}
          <div className="pt-4 flex flex-col items-center space-y-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full md:w-auto min-w-[320px] py-4 px-8 rounded-xl bg-gradient-to-r from-[#c5a880] to-[#b3956c] hover:from-[#d1b791] hover:to-[#c5a880] text-[#0d0f12] text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-xl shadow-[#c5a880]/20 hover:shadow-[#c5a880]/35 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>Create Virtual Museum in Supabase</span>
            </button>

            <p className="text-[11px] text-neutral-500 font-mono tracking-wider">
              {photos.length} photograph{photos.length === 1 ? "" : "s"} ready • Centerpiece{" "}
              {photos.some((p) => p.isCenterpiece) ? "selected" : "automatic"}
            </p>
          </div>
        </form>
      </main>

      {/* Sticky Bottom Action Bar */}
      <aside className="fixed bottom-0 left-0 right-0 z-40 bg-[#121418]/95 backdrop-blur-xl border-t border-white/10 px-4 md:px-8 py-3.5 shadow-2xl">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-white font-medium">
              {recipientName ? `Exhibition for ${recipientName}` : "New 3D Museum"}
            </span>
            <span className="text-[11px] text-neutral-400 font-mono">
              {photos.length} photograph{photos.length === 1 ? "" : "s"} staged •{" "}
              {photos.some((p) => p.isCenterpiece) ? "Centerpiece chosen" : "Ready"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleSubmit()}
            disabled={isSubmitting}
            className="py-3 px-6 rounded-xl bg-gradient-to-r from-[#c5a880] to-[#b3956c] hover:from-[#d1b791] hover:to-[#c5a880] text-[#0d0f12] text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-lg shadow-[#c5a880]/20 flex items-center space-x-2 disabled:opacity-50 flex-shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Create Museum in Supabase</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Creation & Progress Modal */}
      <CreationModal
        isOpen={isModalOpen}
        isSubmitting={isSubmitting}
        statusMessage={statusMessage}
        createdMuseumId={createdId}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
