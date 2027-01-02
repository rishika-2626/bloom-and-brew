import type {
  GalleryImage,
  GalleryCategoryOption,
} from "../types/gallery";

export const galleryCategories: GalleryCategoryOption[] = [
  { id: "all", label: "All moments" },
  { id: "space", label: "Our space" },
  { id: "coffee", label: "Coffee" },
  { id: "food", label: "Food & bakery" },
];

export const galleryImages: GalleryImage[] = [
  {
    id: "cafe-interior",
    src: "/images/home/hero.webp",
    alt: "A sunlit cafe interior filled with green plants",
    caption: "A little corner of calm",
    category: "space",
  },
  {
    id: "latte-art",
    src: "/images/home/coffee.webp",
    alt: "Barista carefully pouring latte art",
    caption: "Crafted with care",
    category: "coffee",
  },
  {
    id: "brunch",
    src: "/images/home/brunch.webp",
    alt: "A guest enjoying a freshly prepared brunch",
    caption: "Mornings worth slowing down for",
    category: "food",
  },
  {
    id: "slow-morning",
    src: "/images/gallery/slow-morning.webp",
    alt: "A cup of coffee resting on an open book",
    caption: "A moment for yourself",
    category: "coffee",
  },
  {
    id: "cafe-seating",
    src: "/images/home/experience.webp",
    alt: "Warm cafe seating with natural textures and plants",
    caption: "Stay a little longer",
    category: "space",
  },
  {
    id: "pastries",
    src: "/images/home/pastry.webp",
    alt: "Fresh pastries dusted with powdered sugar",
    caption: "The sweeter things in life",
    category: "food",
  },
  {
    id: "espresso-machine",
    src: "/images/home/story.webp",
    alt: "An espresso machine in warm cafe lighting",
    caption: "Where the magic begins",
    category: "coffee",
  },
  {
    id: "croissants",
    src: "/images/menu/croissant.webp",
    alt: "Golden flaky croissants served on a table",
    caption: "Little everyday indulgences",
    category: "food",
  },
  {
    id: "latte",
    src: "/images/menu/latte.webp",
    alt: "Freshly brewed latte in a blue ceramic cup",
    caption: "Happiness in a cup",
    category: "coffee",
  },
];