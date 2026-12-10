import type { FeatureCategory, FeatureFilter } from "../types/landing.ts";

interface CategoryFilterProps {
  categories: FeatureCategory[];
  selected: FeatureFilter;
  counts: Record<FeatureFilter, number>;
  onSelect: (category: FeatureFilter) => void;
}

// A row of buttons. It does not own any state: the parent tells it which
// button is selected (props) and is told when the user clicks another one (callback).
function CategoryFilter({ categories, selected, counts, onSelect }: CategoryFilterProps) {
  const options: FeatureFilter[] = ["All", ...categories];

  return (
    <div className="filter-buttons" role="group" aria-label="Filter features by category">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          // The argument is passed by wrapping the call in an arrow function
          onClick={() => onSelect(option)}
          className={option === selected ? "filter-btn is-active" : "filter-btn"}
          aria-pressed={option === selected}
        >
          {option} <span className="filter-count">{counts[option]}</span>
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
