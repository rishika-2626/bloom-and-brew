import { Coffee, Leaf, Heart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { aboutContent } from "../../data/about";

const valueIcons = {
  craft: Coffee,
  care: Leaf,
  connection: Heart,
};

export default function OurValues() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-sand/40 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-muted">
            At the heart of Bloom & Brew
          </p>

          <h2 className="text-4xl md:text-6xl">
            What we believe in.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted">
            Three simple ideas guide everything we do.
          </p>
        </div>

        {/* Values */}
        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {aboutContent.values.map((value, index) => {
            const Icon =
              valueIcons[
                value.id as keyof typeof valueIcons
              ];

            return (
              <motion.article
                key={value.id}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.15,
                }}
                className="text-center"
              >
                <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-sage/40">
                  <Icon
                    size={32}
                    strokeWidth={1.3}
                    className="text-sage"
                  />
                </div>

                <h3 className="text-3xl">
                  {value.title}
                </h3>

                <p className="mx-auto mt-5 max-w-xs text-sm leading-loose text-muted">
                  {value.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}