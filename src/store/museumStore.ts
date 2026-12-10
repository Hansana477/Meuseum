import { create } from "zustand";
import {
  JoystickVector,
  LookDelta,
  MovementInput,
  PhotoData,
  DedicationData,
} from "@/types/museum";
import { SAMPLE_PHOTOS } from "@/lib/samplePhotos";
import { SAMPLE_DEDICATION } from "@/lib/sampleDedication";

interface MuseumState {
  // Loading & Session State
  isLoaded: boolean;
  isEntered: boolean;
  isLocked: boolean;
  isMobile: boolean;
  showControlsGuide: boolean;
  loadingProgress: number;

  // Exhibition & Photos State
  photos: PhotoData[];
  selectedPhoto: PhotoData | null;
  hoveredPhotoId: string | null;

  // Dedication & Details State
  dedication: DedicationData;
  isDedicationModalOpen: boolean;
  isVideoPlaying: boolean;

  // Movement & Touch Controls
  keyboardInput: MovementInput;
  joystickInput: JoystickVector;
  touchLookDelta: LookDelta;

  // Actions
  setIsLoaded: (loaded: boolean) => void;
  setLoadingProgress: (progress: number) => void;
  setIsEntered: (entered: boolean) => void;
  setIsLocked: (locked: boolean) => void;
  setIsMobile: (mobile: boolean) => void;
  setShowControlsGuide: (show: boolean) => void;
  toggleControlsGuide: () => void;

  setPhotos: (photos: PhotoData[]) => void;
  setSelectedPhoto: (photo: PhotoData | null) => void;
  setHoveredPhotoId: (id: string | null) => void;
  nextPhoto: () => void;
  prevPhoto: () => void;

  setDedication: (dedication: DedicationData) => void;
  setIsDedicationModalOpen: (open: boolean) => void;
  setIsVideoPlaying: (playing: boolean) => void;

  setKeyboardInput: (input: Partial<MovementInput>) => void;
  setJoystickInput: (input: JoystickVector) => void;
  setTouchLookDelta: (delta: LookDelta) => void;
  resetControls: () => void;
}

export const useMuseumStore = create<MuseumState>((set, get) => ({
  isLoaded: false,
  isEntered: false,
  isLocked: false,
  isMobile: false,
  showControlsGuide: true,
  loadingProgress: 0,

  photos: SAMPLE_PHOTOS,
  selectedPhoto: null,
  hoveredPhotoId: null,

  dedication: SAMPLE_DEDICATION,
  isDedicationModalOpen: false,
  isVideoPlaying: true,

  keyboardInput: {
    forward: false,
    backward: false,
    left: false,
    right: false,
  },
  joystickInput: { x: 0, y: 0 },
  touchLookDelta: { x: 0, y: 0 },

  setIsLoaded: (isLoaded) => set({ isLoaded }),
  setLoadingProgress: (loadingProgress) => set({ loadingProgress }),
  setIsEntered: (isEntered) => set({ isEntered }),
  setIsLocked: (isLocked) => set({ isLocked }),
  setIsMobile: (isMobile) => set({ isMobile }),
  setShowControlsGuide: (showControlsGuide) => set({ showControlsGuide }),
  toggleControlsGuide: () =>
    set((state) => ({ showControlsGuide: !state.showControlsGuide })),

  setPhotos: (photos) => set({ photos }),
  setSelectedPhoto: (selectedPhoto) => {
    if (selectedPhoto && typeof document !== "undefined" && document.pointerLockElement) {
      document.exitPointerLock();
    }
    set({ selectedPhoto });
  },
  setHoveredPhotoId: (hoveredPhotoId) => set({ hoveredPhotoId }),

  setDedication: (dedication) => set({ dedication }),
  setIsDedicationModalOpen: (isDedicationModalOpen) => {
    if (isDedicationModalOpen && typeof document !== "undefined" && document.pointerLockElement) {
      document.exitPointerLock();
    }
    set({ isDedicationModalOpen });
  },
  setIsVideoPlaying: (isVideoPlaying) => set({ isVideoPlaying }),

  nextPhoto: () => {
    const { photos, selectedPhoto } = get();
    if (!selectedPhoto || photos.length === 0) return;
    const currentIndex = photos.findIndex((p) => p.id === selectedPhoto.id);
    const nextIndex = (currentIndex + 1) % photos.length;
    set({ selectedPhoto: photos[nextIndex] });
  },

  prevPhoto: () => {
    const { photos, selectedPhoto } = get();
    if (!selectedPhoto || photos.length === 0) return;
    const currentIndex = photos.findIndex((p) => p.id === selectedPhoto.id);
    const prevIndex = (currentIndex - 1 + photos.length) % photos.length;
    set({ selectedPhoto: photos[prevIndex] });
  },

  setKeyboardInput: (input) =>
    set((state) => ({
      keyboardInput: { ...state.keyboardInput, ...input },
    })),

  setJoystickInput: (joystickInput) => set({ joystickInput }),
  setTouchLookDelta: (touchLookDelta) => set({ touchLookDelta }),

  resetControls: () =>
    set({
      keyboardInput: {
        forward: false,
        backward: false,
        left: false,
        right: false,
      },
      joystickInput: { x: 0, y: 0 },
      touchLookDelta: { x: 0, y: 0 },
    }),
}));
