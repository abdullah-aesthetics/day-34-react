import type { Faq } from "../types/landing.ts";

// Questions and answers for the FAQ accordion
export const faqs: Faq[] = [
  {
    id: 1,
    question: "How often does Beacon check my website?",
    answer:
      "Every 30 seconds on the Pro plan and every 5 minutes on the free plan. Each check runs from several regions, so a single slow network does not trigger a false alarm."
  },
  {
    id: 2,
    question: "Which channels can Beacon send alerts to?",
    answer:
      "Email, SMS, Slack and any webhook. You can also set an escalation rule: if nobody acknowledges an alert in 10 minutes, the next person on the on-call schedule is notified."
  },
  {
    id: 3,
    question: "Do I need a credit card for the free trial?",
    answer:
      "No. The 14-day trial includes every feature and does not ask for payment details. When it ends, your account moves to the free plan unless you choose to upgrade."
  },
  {
    id: 4,
    question: "Can my customers see the status of my services?",
    answer:
      "Yes. Every account can publish a status page on its own subdomain or on your domain. The page updates by itself and shows past incidents."
  },
  {
    id: 5,
    question: "Can I monitor things other than websites?",
    answer:
      "Yes. Beacon can check APIs, TCP ports, SSL certificates and scheduled jobs that should report in at regular times."
  },
  {
    id: 6,
    question: "How do I cancel my subscription?",
    answer:
      "Open Billing in your account settings and choose Cancel plan. Your monitors keep running until the end of the period you already paid for."
  }
];
