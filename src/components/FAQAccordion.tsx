import { useState } from "react";
import type { Faq } from "../types/landing.ts";
import FAQItem from "./FAQItem.tsx";

interface FAQAccordionProps {
  title: string;
  intro: string;
  faqs: Faq[];
}

function FAQAccordion({ title, intro, faqs }: FAQAccordionProps) {
  // The id of the open question, or null when all are closed.
  // One value means only one answer can be open at a time.
  const [openId, setOpenId] = useState<number | null>(null);

  function handleToggle(id: number) {
    // Clicking the open question closes it, clicking another one opens that one
    setOpenId((previousId) => (previousId === id ? null : id));
  }

  return (
    <section className="section section-faq" id="faq">
      <div className="container faq-layout">
        <div className="section-heading">
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <FAQItem key={faq.id} faq={faq} isOpen={faq.id === openId} onToggle={handleToggle} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQAccordion;
