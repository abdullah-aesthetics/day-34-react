import type { Testimonial } from "../types/landing.ts";
import TestimonialCard from "./TestimonialCard.tsx";

interface TestimonialsSectionProps {
  title: string;
  testimonials: Testimonial[];
}

function TestimonialsSection({ title, testimonials }: TestimonialsSectionProps) {
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <div className="section-heading">
          <h2>{title}</h2>
        </div>

        <div className="grid testimonial-grid">
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              designation={testimonial.designation}
              company={testimonial.company}
              quote={testimonial.quote}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
