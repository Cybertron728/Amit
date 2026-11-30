export type ProjectCategory = "all" | "ugc" | "motion" | "creative";

export interface PortfolioItem {
  id: string;
  title: string;
  file: string;
  poster: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  desc: string;
}

const cloudinaryVideo = (version: number, publicId: string) =>
  `https://res.cloudinary.com/dbhuile2b/video/upload/q_auto/v${version}/${publicId}.webm`;

const cloudinaryPoster = (version: number, publicId: string) =>
  `https://res.cloudinary.com/dbhuile2b/video/upload/so_0,w_324,h_576,c_fill,q_auto,f_jpg/v${version}/${publicId}.jpg`;

export const SHOWREEL_VIDEO_URL =
  "https://res.cloudinary.com/dbhuile2b/video/upload/q_auto/v1779869824/jarvis_unt5cx.webm";

export const HERO_BG_IMAGE =
  "https://9bbqe2ddwjuwuyon.public.blob.vercel-storage.com/hero.webp";

export const HERO_ROLES = [
  "Real to Reel",
  "Motion Graphics",
  "3D Composite",
  "UGC Fitness",
];

export const SPECIALTIES = [
  "Real Estate Reels",
  "Motion Graphics",
  "3D Camera Tracking",
  "UGC & Short-Form",
  "Sound Design",
  "Color Grading",
  "VFX Cleanup",
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "food-ugc",
    title: "Food UGC Commercial",
    file: "https://res.cloudinary.com/dbhuile2b/video/upload/v1779869869/food_uay8ef.webm",
    poster: cloudinaryPoster(1779869869, "food_uay8ef"),
    category: "ugc",
    categoryLabel: "UGC & Fitness",
    desc: "High-impact commercial video edit showcasing dynamic pacing, color correction, and smooth text animation designed to drive product conversions.",
  },
  {
    id: "gym-ugc",
    title: "Gym UGC Fitness Reel",
    file: "https://res.cloudinary.com/dbhuile2b/video/upload/v1779869867/gym_cla3tn.webm",
    poster: cloudinaryPoster(1779869867, "gym_cla3tn"),
    category: "ugc",
    categoryLabel: "UGC & Fitness",
    desc: "Fast-paced UGC fitness showcase with energetic sound effects, synced beat transitions, and viral effects to maximize social engagement.",
  },
  {
    id: "website-motion",
    title: "Website Motion Design",
    file: cloudinaryVideo(1779869853, "website_s9usc2"),
    poster: cloudinaryPoster(1779869853, "website_s9usc2"),
    category: "motion",
    categoryLabel: "Motion Graphics",
    desc: "Sleek motion design showcase tailored for websites, combining smooth vector animations, layout composition, and crisp UI transitions.",
  },
  {
    id: "object-removal",
    title: "Motion Icon for UGC Videos",
    file: cloudinaryVideo(1779869778, "removal_ritgz0"),
    poster: cloudinaryPoster(1779869778, "removal_ritgz0"),
    category: "motion",
    categoryLabel: "Motion Graphics",
    desc: "Custom animated motion icons and visual callouts designed to boost clarity and engagement in UGC videos.",
  },
  {
    id: "dynamic-showreel",
    title: "Fast-Paced Ad Text Edit",
    file: cloudinaryVideo(1779869863, "resized_enabkn"),
    poster: cloudinaryPoster(1779869863, "resized_enabkn"),
    category: "creative",
    categoryLabel: "Creative & 3D",
    desc: "High-retention kinetic typography and punchy motion text overlays engineered to hook viewers in video ads.",
  },
  {
    id: "3d-tracking",
    title: "3D Gym Edit",
    file: cloudinaryVideo(1779869786, "3d_s79tes"),
    poster: cloudinaryPoster(1779869786, "3d_s79tes"),
    category: "creative",
    categoryLabel: "Creative & 3D",
    desc: "Dynamic gym edit featuring 3D camera tracking, virtual element integration, and seamless composite overlays.",
  },
];

export const TECHNICAL_ARSENAL = [
  { abbr: "Pr", name: "Premiere Pro", colorClass: "text-purple-400" },
  { abbr: "Ae", name: "After Effects", colorClass: "text-indigo-400" },
  { abbr: "Ps", name: "Photoshop", colorClass: "text-blue-400" },
  { abbr: "Dv", name: "Resolve", colorClass: "text-rose-400" },
];

export const CAPABILITIES = [
  "Motion Graphics",
  "Color Grading",
  "Sound Design",
  "3D Camera Tracking",
];
