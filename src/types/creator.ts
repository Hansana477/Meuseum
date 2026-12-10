import { PhotoOrientation } from "@/types/museum";

export interface StagedPhoto {
  id: string;
  file: File;
  previewUrl: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  orientation: PhotoOrientation;
  isCenterpiece: boolean;
  originalSize: number;
  compressedSize: number;
}

export interface CreatorFormData {
  recipientName: string;
  museumTitle: string;
  dedicationMessage: string;
  signature: string;
  date: string;
  photos: StagedPhoto[];
  videoFile?: File;
  videoUrl?: string;
}

