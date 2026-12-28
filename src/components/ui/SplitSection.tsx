import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface SplitSectionProps {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  image: string;
  alt: string;
  reverse?: boolean;
  tinted?: boolean;
  children?: ReactNode;
}

export default function SplitSection({
  eyebrow,
  title,
  paragraphs,
  image,
  alt,
  reverse = false,
  tinted = false,
  children,
}: SplitSectionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className={`px-6 py-24 md:py-32 ${
        tinted ? "bg-sand/40" : "bg-ivory"
      }`}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-24">

        {/* Image */}
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className={`aspect-[5/4] overflow-hidden ${
            reverse ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
            delay: reduceMotion ? 0 : 0.1,
          }}
          className={`max-w-xl ${
            reverse ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-muted">
            {eyebrow}
          </p>

          <h2 className="text-4xl leading-tight md:text-6xl">
            {title}
          </h2>

          <div className="mt-7 space-y-5">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-loose text-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {children && (
            <div className="mt-8">{children}</div>
          )}
        </motion.div>
      </div>
    </section>
  );
}