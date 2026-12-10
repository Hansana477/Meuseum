"use client";

import dynamic from "next/dynamic";
import { useKeyboard } from "@/hooks/useKeyboard";
import { useMobileControls } from "@/hooks/useMobileControls";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { ControlsGuide } from "@/components/ui/ControlsGuide";
import { MobileControls } from "@/components/museum/MobileControls";
import { PhotoModal } from "@/components/ui/PhotoModal";
import { DedicationModal } from "@/components/ui/DedicationModal";
import { TopNav } from "@/components/ui/TopNav";
import { useMuseumStore } from "@/store/museumStore";

// Dynamic import with SSR disabled for Three.js Canvas
const MuseumCanvas = dynamic(
  () =>
    import("@/components/museum/MuseumCanvas").then((mod) => mod.MuseumCanvas),
  { ssr: false }
);

export default function Home() {
  // Bind keyboard navigation listeners
  useKeyboard();

  // Detect and configure mobile touch navigation
  useMobileControls();

  const hoveredPhotoId = useMuseumStore((state) => state.hoveredPhotoId);
  const selectedPhoto = useMuseumStore((state) => state.selectedPhoto);
  const isDedicationModalOpen = useMuseumStore(
    (state) => state.isDedicationModalOpen
  );
  const isEntered = useMuseumStore((state) => state.isEntered);
  const isMobile = useMuseumStore((state) => state.isMobile);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#0d0f12]">
      {/* Top Header Navigation */}
      <TopNav />

      {/* 3D Scene Viewport */}
      <MuseumCanvas />

      {/* Hover Inspect Hint when pointing at a photograph */}
      {isEntered &&
        hoveredPhotoId &&
        !selectedPhoto &&
        !isDedicationModalOpen &&
        !isMobile && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none animate-fadeIn">
            <div className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-[#c5a880]/50 text-[#e4d5be] text-xs tracking-wider uppercase shadow-xl flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#c5a880] animate-pulse" />
              <span>Click to inspect photograph</span>
            </div>
          </div>
        )}

      {/* Mobile Touch Navigation (Joystick + Touch Look) */}
      <MobileControls />

      {/* HUD Navigation Guide */}
      <ControlsGuide />

      {/* Interactive Enlarged Photo Modal */}
      <PhotoModal />

      {/* Entrance Dedication Modal */}
      <DedicationModal />

      {/* Exhibition Entry / Loading Screen */}
      <LoadingScreen />
    </main>
  );
}
