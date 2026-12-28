import { motion, useReducedMotion } from "motion/react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
}: PageHeaderProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-sand/40 px-6 py-20 text-center md:py-28">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.6 }}
        className="mx-auto max-w-3xl"
      >
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-muted">
          {eyebrow}
        </p>

        <h1 className="text-5xl leading-tight md:text-7xl">
          {title}
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
          {description}
        </p>
      </motion.div>
    </section>
  );
}