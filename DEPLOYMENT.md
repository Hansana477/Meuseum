# Deployment Guide: Personalized 3D Virtual Museum

This guide provides end-to-end instructions for deploying the **Personalized 3D Virtual Museum** to **Vercel** and connecting it to **Supabase** (PostgreSQL database and Storage).

---

## 1. Supabase Setup (Database & Storage)

### Step 1.1: Create a Free Supabase Project
1. Go to [supabase.com](https://supabase.com) and sign in or create an account.
2. Click **"New Project"**.
3. Choose an organization, enter a project name (e.g., `our-museum`), choose a strong database password, and select a region close to your primary audience.
4. Wait 1–2 minutes for the database to provision.

### Step 1.2: Run the Database Schema SQL
1. In your Supabase project dashboard, navigate to the **SQL Editor** tab on the left sidebar.
2. Click **"New query"**.
3. Copy the entire contents of [`supabase/schema.sql`](./supabase/schema.sql) and paste it into the query window:
   ```sql
   -- Create Museums Table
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

   CREATE INDEX IF NOT EXISTS idx_museums_created_at ON public.museums(created_at DESC);
   ALTER TABLE public.museums ENABLE ROW LEVEL SECURITY;

   CREATE POLICY "Allow public read access to museums"
       ON public.museums FOR SELECT USING (true);

   CREATE POLICY "Allow public insert of new museums"
       ON public.museums FOR INSERT WITH CHECK (true);

   INSERT INTO storage.buckets (id, name, public)
   VALUES ('museum-media', 'museum-media', true)
   ON CONFLICT (id) DO NOTHING;

   CREATE POLICY "Allow public read of museum media"
       ON storage.objects FOR SELECT USING (bucket_id = 'museum-media');

   CREATE POLICY "Allow public upload of museum media"
       ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'museum-media');
   ```
4. Click **"Run"**. You should see `Success. No rows returned`.

### Step 1.3: Retrieve API Credentials
1. In the Supabase dashboard, click the **Settings** gear icon at the bottom of the left sidebar.
2. Navigate to **API**.
3. Copy the following values:
   - **Project URL:** `https://your-project-id.supabase.co`
   - **Project API Keys (`anon` / `public`):** `eyJhbGciOiJIUzI1NiIsInR5cCI6Ik...`
   *(Important: Never use the `service_role` secret key in client environment variables).*

---

## 2. Vercel Deployment

### Step 2.1: Push Code to GitHub
1. Initialize git in your local project directory if not already done:
   ```bash
   git init
   git add .
   git commit -m "Initial release: Personalized 3D Virtual Museum"
   ```
2. Create a new repository on [GitHub](https://github.com).
3. Link your remote and push:
   ```bash
   git remote add origin https://github.com/your-username/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

### Step 2.2: Import to Vercel
1. Go to [vercel.com](https://vercel.com) and log in.
2. Click **"Add New..."** -> **"Project"**.
3. Select your GitHub repository and click **"Import"**.
4. In the **Configure Project** screen:
   - Framework Preset: **Next.js**
   - Root Directory: `./`
5. Expand the **Environment Variables** section and add:
   | Key | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project URL (`https://your-project-id.supabase.co`) |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase Public `anon` Key |
6. Click **"Deploy"**.
7. Vercel will build the Next.js application, bundle Three.js and React Three Fiber components, and assign your production URL (e.g. `https://your-museum.vercel.app`).

---

## 3. Free-Tier Quotas, Limitations & Cost Awareness

Both Vercel and Supabase offer generous free tiers suitable for personal projects, portfolios, and small-scale gifts. However, it is essential to understand their specific limits:

### Supabase Free Tier Limits:
- **Database Storage:** 500 MB included.
- **File Storage:** 1 GB total storage in the `museum-media` bucket.
- **Data Transfer (Egress):** 2 GB / month.
- **Inactivity Pausing:** Free projects pause after 1 week of inactivity. If paused, they can be unpaused directly from the Supabase dashboard at no cost.
- **Client-Side Optimization Safeguard:** This application includes built-in HTML5 Canvas compression (`imageOptimizer.ts`) which automatically reduces raw photos from ~5–15 MB down to ~300–600 KB. This allows approximately 1,500–2,500 photographs to be stored comfortably within the 1 GB free quota.

### Vercel Free Tier (Hobby) Limits:
- **Bandwidth:** 100 GB / month.
- **Build Execution:** 6,000 build minutes / month.
- **Scope:** Non-commercial personal use.

> [!WARNING]
> Hosting and cloud storage on free tiers are **not unlimited**. If your application experiences heavy traffic or stores thousands of high-resolution images, you may exceed the free tier thresholds. Upgrading to Supabase Pro ($25/mo) or Vercel Pro ($20/mo) may be required for high-volume public usage.

---

## 4. Local Development

To run the application locally with your Supabase credentials:

1. Create a `.env.local` file:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000`.

