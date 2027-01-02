export interface PageMetadata {
  title: string;
  description: string;
}

export const pageSEO: Record<string, PageMetadata> = {
  "/": {
    title: "Bloom & Brew | Specialty Coffee & Brunch",
    description:
      "A thoughtfully designed cafe concept celebrating specialty coffee, fresh brunch and the beauty of slowing down.",
  },

  "/menu": {
    title: "Our Menu | Bloom & Brew",
    description:
      "Explore our sample menu of specialty coffee, refreshing drinks, all-day brunch and freshly baked pastries.",
  },

  "/about": {
    title: "Our Story | Bloom & Brew",
    description:
      "Discover the philosophy behind Bloom & Brew: craft, care and meaningful connections.",
  },

  "/gallery": {
    title: "Gallery | Bloom & Brew",
    description:
      "Explore the warm interiors, thoughtfully brewed coffee and delicious food behind the Bloom & Brew concept.",
  },

  "/visit": {
    title: "Visit Us & Reservations | Bloom & Brew",
    description:
      "Explore our fictional cafe location, opening hours and interactive reservation enquiry demonstration.",
  },
};

export const notFoundSEO: PageMetadata = {
  title: "Page Not Found | Bloom & Brew",
  description:
    "This page could not be found. Return to Bloom & Brew to continue exploring.",
};