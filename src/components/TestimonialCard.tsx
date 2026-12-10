interface TestimonialCardProps {
  name: string;
  designation: string;
  company: string;
  quote: string;
}

// "Amna Raza" -> "AR"
function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function TestimonialCard({ name, designation, company, quote }: TestimonialCardProps) {
  return (
    <figure className="testimonial">
      <blockquote>{quote}</blockquote>
      <figcaption>
        <span className="avatar" aria-hidden="true">
          {getInitials(name)}
        </span>
        <span>
          <strong>{name}</strong>
          <span className="testimonial-role">
            {designation}, {company}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export default TestimonialCard;
