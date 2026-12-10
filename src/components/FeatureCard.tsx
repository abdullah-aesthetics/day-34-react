interface FeatureCardProps {
  title: string
  description: string
  icon: string
  isNew?: boolean // the ? means this prop is optional
}

function FeatureCard({ title, description, icon, isNew }: FeatureCardProps) {
  return (
    <article className="feature-card">
      <span className="feature-icon" aria-hidden="true">
        {icon}
      </span>

      <h3>
        {title}
        {/* Conditional rendering: the badge only appears when isNew is true */}
        {isNew && <span className="badge">New</span>}
      </h3>

      <p>{description}</p>
    </article>
  )
}

export default FeatureCard
