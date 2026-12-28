import { useEffect, useRef } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import type { GalleryImage } from "../../types/gallery";

interface LightboxProps {
  images: GalleryImage[];
  activeIndex: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export default function Lightbox({
  images,
  activeIndex,
  onClose,
  onPrevious,
  onNext,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduceMotion = useReducedMotion();

  const image = images[activeIndex];

  // Open modal and prevent background scrolling.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;

    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Keyboard navigation.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrevious();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [onPrevious, onNext]);

  if (!image) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label="Gallery image viewer"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-black/95 text-white backdrop:bg-black"
    >
      <div
        className="relative flex h-full flex-col"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        {/* Top controls */}
        <div className="flex items-center justify-between px-5 py-4 md:px-8">
          <p
            aria-live="polite"
            className="text-sm text-white/70"
          >
            {activeIndex + 1} / {images.length}
          </p>

          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close gallery"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/15"
          >
            <X size={26} strokeWidth={1.5} />
          </button>
        </div>

        {/* Main image area */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center px-12 md:px-24">

          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={image.id}
              src={image.src}
              alt={image.alt}
              initial={
                reduceMotion ? false : { opacity: 0 }
              }
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
              className="max-h-full max-w-full object-contain"
            />
          </AnimatePresence>

          {/* Previous button */}
          <button
            type="button"
            onClick={onPrevious}
            disabled={images.length <= 1}
            aria-label="Previous image"
            className="absolute left-1 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/30 transition-colors hover:bg-white/15 disabled:opacity-30 md:left-6"
          >
            <ChevronLeft size={30} strokeWidth={1.5} />
          </button>

          {/* Next button */}
          <button
            type="button"
            onClick={onNext}
            disabled={images.length <= 1}
            aria-label="Next image"
            className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/30 transition-colors hover:bg-white/15 disabled:opacity-30 md:right-6"
          >
            <ChevronRight size={30} strokeWidth={1.5} />
          </button>
        </div>

        {/* Image caption */}
        <div className="px-6 py-6 text-center">
          <p className="font-heading text-2xl md:text-3xl">
            {image.caption}
          </p>

          <p className="mt-3 hidden text-xs text-white/50 md:block">
            Use arrow keys to navigate · Esc to close
          </p>
        </div>
      </div>
    </dialog>
  );
}