import { PhotoOrientation } from "@/types/museum";

export interface OptimizedImageResult {
  file: File;
  previewUrl: string;
  width: number;
  height: number;
  orientation: PhotoOrientation;
  originalSize: number;
  compressedSize: number;
}

export interface ImageValidationResult {
  isValid: boolean;
  error?: string;
}

const MAX_INPUT_FILE_SIZE = 25 * 1024 * 1024; // 25 MB input limit
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

/**
 * Validates file type and size before processing.
 */
export function validateImageFile(file: File): ImageValidationResult {
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return {
      isValid: false,
      error: `Invalid file format "${file.type}". Please upload JPEG, PNG, or WebP images.`,
    };
  }

  if (file.size > MAX_INPUT_FILE_SIZE) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    return {
      isValid: false,
      error: `File size (${sizeMb} MB) exceeds the maximum allowed limit of 25 MB.`,
    };
  }

  return { isValid: true };
}

/**
 * Compresses and resizes an image on the client using HTML5 Canvas.
 * - Resizes max dimensions to maxWidth/maxHeight (e.g. 1920px) while maintaining aspect ratio
 * - Compresses to JPEG/WebP with 0.84 quality
 * - Automatically computes orientation (portrait, landscape, square)
 */
export async function optimizeImage(
  file: File,
  maxWidth = 1920,
  maxHeight = 1920,
  quality = 0.84
): Promise<OptimizedImageResult> {
  return new Promise((resolve, reject) => {
    const validation = validateImageFile(file);
    if (!validation.isValid) {
      reject(new Error(validation.error));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => reject(new Error("Failed to decode image."));
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        // Determine orientation
        let orientation: PhotoOrientation = "landscape";
        const ratio = width / height;
        if (ratio > 1.15) {
          orientation = "landscape";
        } else if (ratio < 0.87) {
          orientation = "portrait";
        } else {
          orientation = "square";
        }

        // Calculate scaled dimensions
        if (width > maxWidth || height > maxHeight) {
          if (width / maxWidth > height / maxHeight) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        // Render to canvas
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          reject(new Error("Unable to initialize canvas context."));
          return;
        }

        // Draw with high image smoothing quality
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to compressed JPEG blob
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("Image compression failed."));
              return;
            }

            const cleanFileName = file.name.replace(/\.[^/.]+$/, "") + ".jpg";
            const compressedFile = new File([blob], cleanFileName, {
              type: "image/jpeg",
              lastModified: Date.now(),
            });

            const previewUrl = URL.createObjectURL(blob);

            resolve({
              file: compressedFile,
              previewUrl,
              width,
              height,
              orientation,
              originalSize: file.size,
              compressedSize: blob.size,
            });
          },
          "image/jpeg",
          quality
        );
      };

      if (e.target?.result) {
        img.src = e.target.result as string;
      }
    };

    reader.readAsDataURL(file);
  });
}

