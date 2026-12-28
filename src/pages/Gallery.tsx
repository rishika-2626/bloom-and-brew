import { useState, useCallback } from "react";
import { AnimatePresence } from "motion/react";
import { Camera } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import GalleryCard from "../components/ui/GalleryCard";
import Lightbox from "../components/ui/Lightbox";
import ReservationCTA from "../components/sections/ReservationCTA";
import {
  galleryImages,
  galleryCategories,
} from "../data/gallery";
import type { GalleryFilter } from "../types/gallery";

export default function Gallery() {
  const [activeCategory, setActiveCategory] =
    useState<GalleryFilter>("all");

  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const filteredImages = galleryImages.filter(
    (image) =>
      activeCategory === "all" ||
      image.category === activeCategory
  );

  const imageCount = filteredImages.length;

  const handlePrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null || imageCount === 0
        ? null
        : (current - 1 + imageCount) % imageCount
    );
  }, [imageCount]);

  const handleNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null || imageCount === 0
        ? null
        : (current + 1) % imageCount
    );
  }, [imageCount]);

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Little moments, lasting memories"
        title="Through our lens."
        description="A glimpse into our space, our craft, and the everyday moments that make Bloom & Brew special."
      />

      <section className="bg-ivory px-6 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">

          {/* Gallery filters */}
          <div
            role="group"
            aria-label="Filter gallery images"
            className="flex flex-wrap justify-center gap-3"
          >
            {galleryCategories.map((category) => {
              const isActive =
                activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveIndex(null);
                    setActiveCategory(category.id);
                  }}
                  className={`cursor-pointer border px-5 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "border-sage bg-sage text-white"
                      : "border-sand text-charcoal hover:border-sage hover:text-sage"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="mt-5 text-center text-xs text-muted"
          >
            {filteredImages.length} moments to explore
          </p>

          {/* Photo grid */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <GalleryCard
                  key={image.id}
                  image={image}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Closing message */}
          <div className="mx-auto mt-20 max-w-xl text-center">
            <Camera
              size={30}
              strokeWidth={1.3}
              className="mx-auto mb-5 text-caramel"
            />

            <h2 className="text-3xl md:text-4xl">
              Make your own memories.
            </h2>

            <p className="mt-5 leading-relaxed text-muted">
              Some moments are even better experienced
              in person. We look forward to welcoming you.
            </p>
          </div>
        </div>
      </section>

      <ReservationCTA />

      {/* Fullscreen image viewer */}
      {activeIndex !== null && (
        <Lightbox
          images={filteredImages}
          activeIndex={activeIndex}
          onClose={handleClose}
          onPrevious={handlePrevious}
          onNext={handleNext}
        />
      )}
    </>
  );
}