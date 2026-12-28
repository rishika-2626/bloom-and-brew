export type GalleryCategory =
  | "space"
  | "coffee"
  | "food";

export type GalleryFilter = "all" | GalleryCategory;

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
}

export interface GalleryCategoryOption {
  id: GalleryFilter;
  label: string;
}