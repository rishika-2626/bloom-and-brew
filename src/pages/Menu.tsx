import { useState } from "react";
import { AnimatePresence } from "motion/react";
import PageHeader from "../components/ui/PageHeader";
import MenuFilters from "../components/ui/MenuFilters";
import MenuCard from "../components/ui/MenuCard";
import ReservationCTA from "../components/sections/ReservationCTA";
import { menuCategories, menuItems } from "../data/menu";
import type { MenuFilter } from "../types/menu";

export default function Menu() {
  const [activeCategory, setActiveCategory] =
    useState<MenuFilter>("all");

  const visibleCategories = menuCategories.filter(
    (category) =>
      category.id !== "all" &&
      (activeCategory === "all" ||
        category.id === activeCategory)
  );

  const visibleItemCount = menuItems.filter(
    (item) =>
      activeCategory === "all" ||
      item.category === activeCategory
  ).length;

  return (
    <>
      <PageHeader
        eyebrow="Something for every craving"
        title="Our menu."
        description="Thoughtfully prepared, freshly made, and best enjoyed slowly."
      />

      <section className="bg-ivory px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">

          <MenuFilters
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          {/* Menu legend */}
          <div className="mt-8 flex flex-wrap justify-center gap-5 text-xs text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="flex h-3.5 w-3.5 items-center justify-center border border-green-700">
                <span className="h-2 w-2 rounded-full bg-green-700" />
              </span>
              Vegetarian
            </span>

            <span className="inline-flex items-center gap-2">
              <span className="flex h-3.5 w-3.5 items-center justify-center border border-red-700">
                <span className="h-2 w-2 rounded-full bg-red-700" />
              </span>
              Non-vegetarian
            </span>
          </div>

          <p
            aria-live="polite"
            className="mt-5 text-center text-xs text-muted"
          >
            Showing {visibleItemCount} items
          </p>

          {/* Menu categories */}
          <div className="mt-16 space-y-16">
            {visibleCategories.map((category) => (
              <section key={category.id}>
                <div className="mb-4 flex items-center gap-5">
                  <h2 className="text-3xl md:text-4xl">
                    {category.label}
                  </h2>

                  <div className="h-px flex-1 bg-sand" />
                </div>

                <div className="grid gap-x-12 md:grid-cols-2">
                  <AnimatePresence initial={false}>
                    {menuItems
                      .filter(
                        (item) => item.category === category.id
                      )
                      .map((item) => (
                        <MenuCard
                          key={item.id}
                          item={item}
                        />
                      ))}
                  </AnimatePresence>
                </div>
              </section>
            ))}
          </div>

          {/* Additional information */}
          <div className="mt-16 text-center text-sm leading-relaxed text-muted">
            <p>
              Please let us know about any allergies or
              dietary requirements before ordering.
            </p>

            <p className="mt-2">
              Sample menu for demonstration purposes.
            </p>
          </div>
        </div>
      </section>

      <ReservationCTA />
    </>
  );
}