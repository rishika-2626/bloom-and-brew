import { menuCategories } from "../../data/menu";
import type { MenuFilter } from "../../types/menu";

interface MenuFiltersProps {
  activeCategory: MenuFilter;
  onCategoryChange: (category: MenuFilter) => void;
}

export default function MenuFilters({
  activeCategory,
  onCategoryChange,
}: MenuFiltersProps) {
  return (
    <div
      role="group"
      aria-label="Filter menu by category"
      className="flex flex-wrap justify-center gap-3"
    >
      {menuCategories.map((category) => {
        const isActive = activeCategory === category.id;

        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onCategoryChange(category.id)}
            className={`cursor-pointer border px-5 py-3 text-sm font-medium transition-colors duration-200 ${
              isActive
                ? "border-sage bg-sage text-white"
                : "border-sand bg-transparent text-charcoal hover:border-sage hover:text-sage"
            }`}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}