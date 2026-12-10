import type { FeatureCategory } from "../types/landing.ts";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  category: FeatureCategory;
}

function FeatureCard({ title, description, icon, category }: FeatureCardProps) {
  return (
    <article className="feature-card">
      <div className="feature-card-top">
        <span className="feature-icon" aria-hidden="true">
          {icon}
        </span>
        <span className="category-label">{category}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export default FeatureCard;
