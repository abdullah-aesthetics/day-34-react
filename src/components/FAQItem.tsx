import type { Faq } from "../types/landing.ts";

interface FAQItemProps {
  faq: Faq;
  isOpen: boolean;
  onToggle: (id: number) => void;
}

// One question. It does not know if other items are open: the parent decides "isOpen".
function FAQItem({ faq, isOpen, onToggle }: FAQItemProps) {
  const buttonId = `faq-button-${faq.id}`;
  const panelId = `faq-panel-${faq.id}`;

  return (
    <div className={isOpen ? "faq-item is-open" : "faq-item"}>
      <h3>
        <button
          id={buttonId}
          className="faq-question"
          type="button"
          onClick={() => onToggle(faq.id)}
          aria-expanded={isOpen}
          aria-controls={panelId}
        >
          <span>{faq.question}</span>
          <span className="faq-icon" aria-hidden="true"></span>
        </button>
      </h3>

      {/* The panel is always in the page: CSS animates its height when "is-open" is added */}
      <div id={panelId} className="faq-panel" role="region" aria-labelledby={buttonId}>
        <div className="faq-panel-inner">
          <p>{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default FAQItem;
