# Personalized 3D Virtual Museum

An immersive, browser-based 3D virtual art gallery and museum built with **Next.js 14 (App Router)**, **TypeScript**, **React Three Fiber (R3F)**, **Three.js**, **Tailwind CSS**, and **Supabase**.

Inspired by the conceptual visitor experience of Giftvera's "Our Museum", this original application allows anyone to curate a personalized virtual museum featuring their own photographs, a custom dedication plaque, an ambient multimedia screen, and share a private link with a recipient. The recipient explores their dedicated 3D gallery in an intimate, solo first-person walkthrough.

---

## 🏛️ Key Features

### 1. Architectural 3D Environment
- **Authentic Gallery Interior:** Minimalist off-white walls, polished light-stone floors with procedural tile reflections, dark bronze skirting baseboards, and high ceilings with luminous recessed skylights.
- **Museum Wing Layout:**
  - **Entrance Foyer:** Welcome space housing the engraved lectern dedication plaque.
  - **Main Exhibition Hall:** Broad gallery with West and East wings and two central freestanding partition exhibition walls.
  - **Centerpiece Pavilion:** Grand end gallery with classical-modern portal columns, dark stone backing, and a monumental 5.2m × 3.2m gilded centerpiece frame.
- **Curated Lighting:** Soft ambient glow, dual-tone hemisphere ceiling bounce, directional sunlight with soft shadows, and warm overhead spotlights targeting each artwork.

### 2. Dual Navigation System
- **Desktop First-Person Controls:**
  - `W`, `A`, `S`, `D` / Arrow keys for movement.
  - Pointer Lock 360° mouse look with clamped pitch (-85° to +85°).
  - Human eye-height kinematic controller (1.7m) with smooth damping.
  - `ESC` to release cursor.
- **Mobile Touch Controls:**
  - Responsive on-screen virtual joystick on the bottom-left for walking and strafing.
  - Touch-to-look drag surface on the right half of the screen.
  - Scroll prevention (`touch-action: none`) for uninterrupted mobile smartphone navigation.
- **Collision Detection:** Continuous 2D circle-to-AABB collision resolution with sliding along walls, interior partitions, columns, planters, and seating benches.

### 3. Interactive Exhibition Artworks
- **Multi-Format Frames:** Supports portrait (1.6m × 2.2m), landscape (2.4m × 1.6m), and square (1.8m × 1.8m) frames with linen mat boards (passe-partout), bronze outer molding, and specular glass sheen.
- **Grand Centerpiece:** Monumental centerpiece frame illuminated by triple spotlights.
- **Interactive Lightbox Modal:** Clicking any photograph releases the cursor and opens a fullscreen high-resolution viewer with title, subtitle, date, curator description, and next/previous keyboard navigation (`Left` / `Right` arrows).

### 4. Entrance Dedication Plaque & Details
- **Lectern Dedication Plaque:** Angled lectern stand in the entrance foyer displaying recipient name, exhibition title, personal message, signature, and date. Clickable to open a high-resolution presentation modal.
- **Gallery Video Display:** 16:9 multimedia screen playing ambient looping footage with play/pause interaction.
- **Botanical Accents:** Sculptural potted ficus/olive plants with fluted ceramic pots, brass collar trim, and warm floor uplights.

### 5. Curator Studio (`/create`)
- **Dedication Composer:** Input recipient name, title, personal story, and signature with live character counter.
- **Client-Side Image Optimizer:** Automatically resizes raw images (max 1920px), derives orientation, and compresses down to ~300–600 KB to preserve Supabase free storage quotas.
- **Exhibition Reordering & Centerpiece Picker:** Move photos up or down in the exhibition sequence and designate the Grand Centerpiece with one click.
- **Optional Media Uploader:** Upload short MP4 videos or provide external URLs.

### 6. Private Dynamic Link System (`/museum/[id]`)
- **Dynamic Routing:** Loads recipient-specific photographs and dedications by UUID.
- **Privacy Protection:** Enforces `robots: { index: false, follow: false }` so search engines never index personal family galleries.
- **Solo Visitor Session:** Zero multiplayer synchronization, zero tracking, zero accounts required.
- **Invalid Link Handling:** Graceful 404 gallery screen for missing or expired identifiers.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| **Next.js 14 (App Router)** | Application framework, dynamic routing, metadata |
| **TypeScript** | Strict type safety and maintainable contracts |
| **React Three Fiber (R3F)** | Declarative 3D scene graph within React |
| **Three.js** | 3D rendering engine, materials, geometries, and lighting |
| **@react-three/drei** | 3D loaders and math utilities |
| **Tailwind CSS** | Styling and responsive UI design |
| **Zustand** | Lightweight global state management |
| **@supabase/supabase-js** | PostgreSQL database and Storage client |
| **Lucide React** | Clean, minimalist UI iconography |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.17+ or 20+
- npm, pnpm, or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/your-username/your-repo-name.git
cd meuseum

# Install dependencies
npm install
```

### Environment Configuration
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Fill in your Supabase project credentials (see [`DEPLOYMENT.md`](./DEPLOYMENT.md) for full instructions):
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```
*(Note: If left blank, the application automatically operates in local prototyping mode using browser localStorage).*

### Running the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Creating a Production Build
```bash
npm run build
npm run start
```

---

## 📖 Project Structure

```text
meuseum/
├── src/
│   ├── app/
│   │   ├── create/page.tsx           # Curator studio page
│   │   ├── museum/[id]/page.tsx      # Dynamic private museum route
│   │   ├── layout.tsx                # Root layout & font definition
│   │   ├── page.tsx                  # Featured 3D exhibition landing
│   │   ├── globals.css               # Global styles & touch resets
│   │   ├── not-found.tsx             # Gallery 404 page
│   │   └── error.tsx                 # Error boundary
│   │
│   ├── components/
│   │   ├── creator/                  # Studio creation components
│   │   │   ├── CreationModal.tsx
│   │   │   ├── DedicationForm.tsx
│   │   │   ├── PhotoItemCard.tsx
│   │   │   ├── PhotoUploader.tsx
│   │   │   └── VideoUploader.tsx
│   │   │
│   │   ├── museum/                   # 3D R3F components
│   │   │   ├── CenterpieceFrame.tsx  # Monumental centerpiece frame
│   │   │   ├── DedicationPlaque.tsx  # Entrance lectern plaque
│   │   │   ├── DesktopControls.tsx   # Pointer lock handler
│   │   │   ├── DynamicMuseumViewer.tsx
│   │   │   ├── ExhibitionScreen.tsx  # 16:9 video display screen
│   │   │   ├── FirstPersonController.tsx # Kinematic movement & look
│   │   │   ├── GalleryPlants.tsx     # Sculptural potted plants
│   │   │   ├── MobileControls.tsx    # Virtual joystick & touch look
│   │   │   ├── MuseumCanvas.tsx      # R3F Canvas wrapper
│   │   │   ├── MuseumClientContainer.tsx
│   │   │   ├── MuseumEnvironment.tsx # Procedural architecture & walls
│   │   │   ├── MuseumLighting.tsx    # Ambient & exhibition spotlights
│   │   │   ├── MuseumScene.tsx       # 3D Scene container
│   │   │   ├── PhotoExhibition.tsx   # Wall placement orchestrator
│   │   │   ├── PhotoFrame.tsx        # Framed artwork component
│   │   │   └── PhotoWall.tsx         # Wall cluster renderer
│   │   │
│   │   └── ui/                       # HTML / HUD components
│   │       ├── ControlsGuide.tsx     # Floating HUD navigation badge
│   │       ├── DedicationModal.tsx   # Fullscreen dedication reader
│   │       ├── InvalidMuseum.tsx     # Missing link screen
│   │       ├── LoadingScreen.tsx     # Entrance loading screen
│   │       ├── PhotoModal.tsx        # High-res photo lightbox
│   │       └── TopNav.tsx            # Header navigation bar
│   │
│   ├── hooks/
│   │   ├── useKeyboard.ts            # WASD key listeners
│   │   └── useMobileControls.ts      # Touch device detection
│   │
│   ├── lib/
│   │   ├── collisions.ts             # 2D circle-to-AABB collision math
│   │   ├── constants.ts              # Museum layout & collider coordinates
│   │   ├── imageOptimizer.ts         # Client-side canvas compression
│   │   ├── placements.ts             # Dynamic wall slot mapping algorithm
│   │   ├── sampleDedication.ts       # Default dedication data
│   │   ├── samplePhotos.ts           # Curated default exhibition photos
│   │   └── supabase/
│   │       ├── client.ts             # Supabase client instantiation
│   │       └── service.ts            # Storage uploads and database CRUD
│   │
│   ├── store/
│   │   └── museumStore.ts            # Zustand global exhibition store
│   │
│   └── types/
│       ├── creator.ts                # Creator form type definitions
│       └── museum.ts                 # 3D vectors, colliders, and photo types
│
├── supabase/
│   └── schema.sql                    # PostgreSQL table, RLS, and storage script
│
├── DEPLOYMENT.md                     # Comprehensive Vercel & Supabase guide
├── README.md
└── package.json
```

---

## 🔒 Security & Privacy

- **`noindex, nofollow` by Default:** Every private museum route specifies non-indexing meta tags to prevent search engines from discovering personal galleries.
- **Client-Side Credential Safety:** Frontend code interacts with Supabase strictly via the public `anon` key. The `service_role` secret is never packaged or exposed.
- **Row Level Security:** Database policies restrict modifications while enabling link-based viewing.
- **Client-Side Sanitization:** File validation verifies MIME types and restricts oversized uploads before network activity.

---

## 📜 License

MIT License. Open-source for personal and educational use.

