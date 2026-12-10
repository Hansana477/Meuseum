-- ==============================================================
-- PERSONALIZED 3D VIRTUAL MUSEUM - SUPABASE DATABASE SCHEMA
-- ==============================================================

-- 1. Create Museums Table
CREATE TABLE IF NOT EXISTS public.museums (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    recipient_name TEXT NOT NULL,
    museum_title TEXT NOT NULL,
    dedication_message TEXT NOT NULL,
    signature TEXT NOT NULL,
    date TEXT,
    photos JSONB NOT NULL DEFAULT '[]'::jsonb,
    video_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Index on Created At for performance
CREATE INDEX IF NOT EXISTS idx_museums_created_at ON public.museums(created_at DESC);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.museums ENABLE ROW LEVEL SECURITY;

-- 4. Create RLS Policies
-- Allow anyone with a museum UUID to view the museum
CREATE POLICY "Allow public read access to museums"
    ON public.museums
    FOR SELECT
    USING (true);

-- Allow anyone to create/insert a new personalized museum
CREATE POLICY "Allow public insert of new museums"
    ON public.museums
    FOR INSERT
    WITH CHECK (true);

-- 5. Storage Bucket Configuration
-- Create storage bucket for museum media (photos and videos)
INSERT INTO storage.buckets (id, name, public)
VALUES ('museum-media', 'museum-media', true)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS Policies:
-- Allow public download of photos and media
CREATE POLICY "Allow public read of museum media"
    ON storage.objects
    FOR SELECT
    USING (bucket_id = 'museum-media');

-- Allow anyone to upload photos and media to the museum-media bucket
CREATE POLICY "Allow public upload of museum media"
    ON storage.objects
    FOR INSERT
    WITH CHECK (bucket_id = 'museum-media');

