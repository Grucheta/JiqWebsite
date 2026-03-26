import { CATEGORIES, CreationCategory } from "@/data/jewelry";

/**
 * Filter bar for selecting creation categories.
 * Renders a row of buttons, highlighting the active filter.
 */
interface CategoryFilterProps {
  /** Currently selected category (undefined = all) */
  activeCategory: CreationCategory | undefined;
  /** Callback when user clicks a category */
  onSelect: (category: CreationCategory | undefined) => void;
}

export default function CategoryFilter({ activeCategory, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center" role="group" aria-label="Filter by category">
      {/* "All" button */}
      <FilterButton
        label="All"
        isActive={activeCategory === undefined}
        onClick={() => onSelect(undefined)}
      />

      {/* One button per category */}
      {CATEGORIES.map((cat) => (
        <FilterButton
          key={cat.value}
          label={cat.label}
          isActive={activeCategory === cat.value}
          onClick={() => onSelect(cat.value)}
        />
      ))}
    </div>
  );
}

/** Individual filter button */
function FilterButton({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm transition-colors ${
        isActive
          ? "bg-gold-600 text-white"
          : "bg-white text-charcoal border border-gray-200 hover:border-gold-300 hover:text-gold-700"
      }`}
      aria-pressed={isActive}
    >
      {label}
    </button>
  );
}
