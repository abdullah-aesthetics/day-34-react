import FeatureCard from './FeatureCard'
import type { Feature } from '../data/content'

interface FeaturesSectionProps {
  features: Feature[] // an array of objects passed as one prop
}

function FeaturesSection({ features }: FeaturesSectionProps) {
  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Features</p>
          <h2>Everything your team needs in one place</h2>
          <p>Simple tools that stay out of your way, so you can focus on the work itself.</p>
        </div>

        <div className="card-grid">
          {/* One FeatureCard component is used six times, each with different props */}
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              isNew={feature.isNew}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
