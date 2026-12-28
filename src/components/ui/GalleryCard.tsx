import { Maximize2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { GalleryImage } from "../../types/gallery";

interface GalleryCardProps {
  image: GalleryImage;
  onClick: () => void;
}

export default function GalleryCard({
  image,
  onClick,
}: GalleryCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      layout={!reduceMotion}
      initial={
        reduceMotion ? false : { opacity: 0, y: 15 }
      }
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.3 }}
      onClick={onClick}
      aria-label={`View image: ${image.caption}`}
      className="group relative block aspect-[4/5] w-full cursor-pointer overflow-hidden bg-sand text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage"
    >
      {/* Image */}
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100" />

      {/* Caption */}
      <div className="absolute inset-x-0 bottom-0 p-5 text-white transition-all duration-300 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
        <p className="font-heading text-xl">
          {image.caption}
        </p>
      </div>

      {/* Expand icon */}
      <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
        <Maximize2 size={17} strokeWidth={1.5} />
      </div>
    </motion.button>
  );
}