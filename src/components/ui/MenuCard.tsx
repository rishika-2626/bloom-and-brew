import { Star } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { MenuItem } from "../../types/menu";
import { cafe } from "../../data/cafe";

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
      className="border-b border-sand py-6"
    >
      <div className="flex items-start justify-between gap-4">

        <div className="flex items-start gap-3">

          {/* Vegetarian indicator */}
          <span
            role="img"
            aria-label={
              item.vegetarian ? "Vegetarian" : "Non-vegetarian"
            }
            className={`mt-2 flex h-3.5 w-3.5 shrink-0 items-center justify-center border ${
              item.vegetarian
                ? "border-green-700"
                : "border-red-700"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                item.vegetarian
                  ? "bg-green-700"
                  : "bg-red-700"
              }`}
            />
          </span>

          <div>
            <h3 className="text-xl leading-snug md:text-2xl">
              {item.name}
            </h3>

            {item.signature && (
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted">
                <Star size={12} />
                House signature
              </span>
            )}
          </div>
        </div>

        <span className="shrink-0 font-medium">
          {cafe.currency}{item.price}
        </span>
      </div>

      <p className="mt-3 pl-6 text-sm leading-relaxed text-muted">
        {item.description}
      </p>
    </motion.article>
  );
}