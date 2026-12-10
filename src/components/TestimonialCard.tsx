interface TestimonialCardProps {
  name: string
  designation: string
  description: string
}

// "Amina Rahman" becomes "AR"
function getInitials(name: string): string {
  return name
    .split(' ')
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
}

function TestimonialCard({ name, designation, description }: TestimonialCardProps) {
  return (
    <figure className="testimonial-card">
      <blockquote>“{description}”</blockquote>

      <figcaption>
        <span className="avatar" aria-hidden="true">
          {getInitials(name)}
        </span>
        <span>
          <strong>{name}</strong>
          <small>{designation}</small>
        </span>
      </figcaption>
    </figure>
  )
}

export default TestimonialCard
