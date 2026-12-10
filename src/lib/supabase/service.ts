import { supabase, isSupabaseConfigured } from "./client";
import { PhotoData } from "@/types/museum";
import { SAMPLE_PHOTOS } from "../samplePhotos";
import { SAMPLE_DEDICATION } from "../sampleDedication";

export interface CreateMuseumInput {
  id?: string;
  recipientName: string;
  museumTitle: string;
  dedicationMessage: string;
  signature: string;
  date?: string;
  photos: PhotoData[];
  videoUrl?: string;
}

export interface MuseumRecord {
  id: string;
  recipient_name: string;
  museum_title: string;
  dedication_message: string;
  signature: string;
  date?: string;
  photos: PhotoData[];
  video_url?: string;
  created_at: string;
}

function getSupabaseInstance() {
  if (!isSupabaseConfigured() || !supabase) {
    throw new Error(
      "Supabase is not configured yet. Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your .env.local file."
    );
  }
  return supabase;
}

/**
 * Uploads a photograph to Supabase Storage bucket `museum-media`.
 */
export async function uploadMuseumPhoto(
  museumId: string,
  file: File,
  photoId: string
): Promise<string> {
  const client = getSupabaseInstance();
  const fileExt = file.name.split(".").pop() || "jpg";
  const filePath = `${museumId}/${photoId}.${fileExt}`;

  const { error: uploadError } = await client.storage
    .from("museum-media")
    .upload(filePath, file, {
      cacheControl: "31536000",
      upsert: true,
    });

  if (uploadError) {
    throw new Error(`Photo upload failed: ${uploadError.message}`);
  }

  const { data } = client.storage
    .from("museum-media")
    .getPublicUrl(filePath);

  return data.publicUrl;
}

/**
 * Uploads an optional exhibition video to Supabase Storage.
 */
export async function uploadMuseumVideo(
  museumId: string,
  file: File
): Promise<string> {
  const client = getSupabaseInstance();
  const fileExt = file.name.split(".").pop() || "mp4";
  const filePath = `${museumId}/exhibition-video.${fileExt}`;

  const { error } = await client.storage
    .from("museum-media")
    .upload(filePath, file, {
      cacheControl: "31536000",
      upsert: true,
    });

  if (error) {
    throw new Error(`Video upload failed: ${error.message}`);
  }

  const { data } = client.storage
    .from("museum-media")
    .getPublicUrl(filePath);

  return data.publicUrl;
}

/**
 * Inserts the new museum record directly into the Supabase `museums` PostgreSQL table.
 */
export async function createMuseumInDatabase(
  input: CreateMuseumInput
): Promise<{ id: string }> {
  const client = getSupabaseInstance();
  const targetId = input.id || crypto.randomUUID();

  const { data, error } = await client
    .from("museums")
    .insert({
      id: targetId,
      recipient_name: input.recipientName,
      museum_title: input.museumTitle,
      dedication_message: input.dedicationMessage,
      signature: input.signature,
      date:
        input.date ||
        new Date().toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        }),
      photos: input.photos,
      video_url: input.videoUrl || null,
    })
    .select("id")
    .single();

  if (error || !data) {
    throw new Error(
      `Database record creation failed: ${error?.message || "Unknown Supabase error"}`
    );
  }

  return { id: data.id };
}

/**
 * Retrieves a museum record by its UUID directly from Supabase PostgreSQL.
 */
export async function getMuseumById(id: string): Promise<MuseumRecord | null> {
  // Support featured sample demo route
  if (id === "sample") {
    return {
      id: "sample",
      recipient_name: SAMPLE_DEDICATION.recipientName,
      museum_title: SAMPLE_DEDICATION.title,
      dedication_message: SAMPLE_DEDICATION.message,
      signature: SAMPLE_DEDICATION.signature,
      date: SAMPLE_DEDICATION.date,
      photos: SAMPLE_PHOTOS,
      video_url: SAMPLE_DEDICATION.videoUrl,
      created_at: new Date().toISOString(),
    };
  }

  if (!isSupabaseConfigured() || !supabase) {
    return null;
  }

  try {
    const { data, error } = await supabase
      .from("museums")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      return null;
    }

    return data as MuseumRecord;
  } catch (err) {
    console.error("Error retrieving museum from Supabase:", err);
    return null;
  }
}
