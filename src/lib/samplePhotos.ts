import { PhotoData } from "@/types/museum";

export const SAMPLE_PHOTOS: PhotoData[] = [
  // --- MAIN GALLERY: WEST WALL (Landscape & Portrait) ---
  {
    id: "photo-1",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80",
    title: "Misty Valley Dawn",
    subtitle: "Yosemite National Park",
    description: "The morning sun piercing through mountain mist, casting golden hues across ancient pine forests.",
    date: "Autumn 2023",
    orientation: "landscape",
  },
  {
    id: "photo-2",
    url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    title: "Serenity Above Clouds",
    subtitle: "High Alps",
    description: "Quiet solitary peaks rising gently above a dense sea of clouds at sunset.",
    date: "Summer 2023",
    orientation: "portrait",
  },
  {
    id: "photo-3",
    url: "https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&w=1600&q=80",
    title: "Aurora in the Night",
    subtitle: "Tromsø, Norway",
    description: "A cosmic dance of emerald light across crystalline arctic skies.",
    date: "Winter 2024",
    orientation: "landscape",
  },

  // --- MAIN GALLERY: EAST WALL (Portrait, Square & Landscape) ---
  {
    id: "photo-4",
    url: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80",
    title: "Golden Hour Bloom",
    subtitle: "Provence, France",
    description: "Wildflowers glowing in the gentle warmth of Mediterranean twilight.",
    date: "Spring 2023",
    orientation: "portrait",
  },
  {
    id: "photo-5",
    url: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=1400&q=80",
    title: "Canopy of Light",
    subtitle: "Black Forest",
    description: "Sunlight filtering in brilliant beams through a dense green forest canopy.",
    date: "Summer 2023",
    orientation: "square",
  },
  {
    id: "photo-6",
    url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80",
    title: "Endless Horizons",
    subtitle: "Pacific Coastline",
    description: "Rolling coastal cliffs meeting the infinite azure of the open ocean.",
    date: "Autumn 2023",
    orientation: "landscape",
  },

  // --- WEST PARTITION WALL: EAST FACE (Facing Central Aisle) ---
  {
    id: "photo-7",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
    title: "Solitude by the Shore",
    subtitle: "Maldives",
    description: "Pristine white sands washed gently by turquoise ripples under a peaceful sky.",
    date: "Winter 2023",
    orientation: "landscape",
  },
  {
    id: "photo-8",
    url: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
    title: "Whispering Pines",
    subtitle: "Oregon Wilderness",
    description: "Tall evergreens standing silent under a soft winter snowfall.",
    date: "Winter 2024",
    orientation: "portrait",
  },

  // --- EAST PARTITION WALL: WEST FACE (Facing Central Aisle) ---
  {
    id: "photo-9",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80",
    title: "Reflections in Emerald",
    subtitle: "Lake Braies, Italy",
    description: "Still wooden boats resting on glass-like alpine water beneath dramatic limestone cliffs.",
    date: "Spring 2024",
    orientation: "landscape",
  },
  {
    id: "photo-10",
    url: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80",
    title: "Architectural Symmetry",
    subtitle: "Copenhagen",
    description: "Clean minimalist lines, light, and geometry merging in architectural harmony.",
    date: "Summer 2024",
    orientation: "portrait",
  },

  // --- CENTERPIECE PAVILION: SIDE WINGS ---
  {
    id: "photo-11",
    url: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1200&q=80",
    title: "Bridge to Somewhere",
    subtitle: "Appalachia",
    description: "A stone bridge enveloped in lush green moss and flowing mountain water.",
    date: "Summer 2023",
    orientation: "portrait",
  },
  {
    id: "photo-12",
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    title: "Sunset Over the Dunes",
    subtitle: "Namib Desert",
    description: "Warm crimson and terracotta shadows shifting slowly across sweeping desert sands.",
    date: "Autumn 2024",
    orientation: "landscape",
  },

  // --- GRAND CENTERPIECE PHOTOGRAPH ---
  {
    id: "photo-centerpiece",
    url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2000&q=85",
    title: "The Eternal Constellation",
    subtitle: "Mount Rainier at Midnight",
    description: "A breathtaking panoramic view of the Milky Way galaxy stretching across snowcapped peaks, capturing the infinite beauty of our shared journey through time and memory.",
    date: "Midnight, Summer Solstice",
    orientation: "landscape",
    isCenterpiece: true,
  },
];

