import ContactForm from "./ContactForm.tsx";

interface ContactSectionProps {
  title: string;
  intro: string;
}

function ContactSection({ title, intro }: ContactSectionProps) {
  return (
    <section className="section" id="contact">
      <div className="container contact-layout">
        <div className="section-heading">
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}

export default ContactSection;
