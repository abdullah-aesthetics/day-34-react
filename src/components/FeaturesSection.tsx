import { useState } from "react";
import type { ChangeEvent } from "react";
import type { Feature, FeatureCategory, FeatureFilter } from "../types/landing.ts";
import CategoryFilter from "./CategoryFilter.tsx";
import FeatureCard from "./FeatureCard.tsx";

interface FeaturesSectionProps {
  title: string;
  intro: string;
  categories: FeatureCategory[];
  features: Feature[];
}

function FeaturesSection({ title, intro, categories, features }: FeaturesSectionProps) {
  // Two pieces of state. Everything else on the screen is calculated from them.
  const [selectedCategory, setSelectedCategory] = useState<FeatureFilter>("All");
  const [search, setSearch] = useState("");

  function handleSearchChange(event: ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  function clearFilters() {
    setSelectedCategory("All");
    setSearch("");
  }

  // Derived data: calculated on every render, so it is never stored in state
  const query = search.trim().toLowerCase();
  const visibleFeatures = features.filter((feature) => {
    const matchesCategory = selectedCategory === "All" || feature.category === selectedCategory;
    const matchesSearch =
      query === "" ||
      feature.title.toLowerCase().includes(query) ||
      feature.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  // How many features each filter button would show (used for the small numbers on the buttons)
  const counts: Record<FeatureFilter, number> = {
    All: features.length,
    Monitoring: 0,
    Alerts: 0,
    Reporting: 0
  };
  features.forEach((feature) => {
    counts[feature.category] += 1;
  });

  const hasFilters = selectedCategory !== "All" || query !== "";

  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section-heading">
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>

        <div className="feature-controls">
          <CategoryFilter
            categories={categories}
            selected={selectedCategory}
            counts={counts}
            onSelect={setSelectedCategory}
          />

          <div className="feature-search">
            <label htmlFor="feature-search">Search features</label>
            <input
              id="feature-search"
              type="search"
              value={search}
              onChange={handleSearchChange}
              placeholder="For example: alerts"
              autoComplete="off"
            />
          </div>
        </div>

        <p className="result-count" aria-live="polite">
          Showing {visibleFeatures.length} of {features.length} features
        </p>

        {/* Conditional rendering: the grid when there are results, a message when there are none */}
        {visibleFeatures.length > 0 ? (
          <div className="grid feature-grid">
            {visibleFeatures.map((feature) => (
              <FeatureCard
                key={feature.id}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                category={feature.category}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p className="empty-title">No features found</p>
            <p>
              {query !== ""
                ? `Nothing matches \u201c${search.trim()}\u201d`
                : "There are no features in this category"}
              {selectedCategory !== "All" && query !== "" ? ` in ${selectedCategory}.` : "."}
            </p>
            {/* && : show the button only when a filter is active */}
            {hasFilters && (
              <button className="btn btn-dark btn-small" type="button" onClick={clearFilters}>
                Show all features
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturesSection;
