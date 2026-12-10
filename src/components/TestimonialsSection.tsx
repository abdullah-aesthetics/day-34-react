import TestimonialCard from './TestimonialCard'
import type { Testimonial } from '../data/content'

interface TestimonialsSectionProps {
  testimonials: Testimonial[]
}

function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section className="section section-light" id="testimonials">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Testimonials</p>
          <h2>Loved by teams of every size</h2>
          <p>Here is what people say after their first month with Orbitly.</p>
        </div>

        <div className="card-grid">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              designation={testimonial.designation}
              description={testimonial.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
