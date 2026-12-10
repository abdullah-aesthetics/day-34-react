import type {
  ButtonLink,
  Feature,
  FeatureCategory,
  LinkGroup,
  Monitor,
  NavLink,
  Statistic,
  Testimonial
} from "../types/landing.ts";

// ---------- All the text of the landing page lives here ----------
// Components receive this data through props, so changing a word here
// changes the page without touching any component.
// (These are NAMED exports: components import them with { curly braces }.)

export const brandName = "Beacon";
export const tagline = "Uptime monitoring for teams that ship.";

export const navLinks: NavLink[] = [
  { id: 1, label: "Features", href: "#features" },
  { id: 2, label: "Results", href: "#results" },
  { id: 3, label: "Insights", href: "#insights" },
  { id: 4, label: "Testimonials", href: "#testimonials" },
  { id: 5, label: "FAQ", href: "#faq" },
  { id: 6, label: "Contact", href: "#contact" }
];

// The call-to-action buttons now open the free trial window, so they only need a label.
export const navCtaLabel = "Start free";

export const hero = {
  eyebrow: "Website & API monitoring",
  title: "Know your site is down before your users do.",
  description:
    "Beacon checks your websites and APIs every 30 seconds from 12 regions, then alerts the right person the moment something breaks.",
  primaryLabel: "Start free trial",
  secondaryButton: { label: "See how it works", href: "#features" } satisfies ButtonLink,
  note: "14-day trial. No credit card needed."
};

// Shown in the dashboard illustration in the hero
export const monitors: Monitor[] = [
  { id: 1, name: "beacon.example.com", status: "operational", responseMs: 182 },
  { id: 2, name: "api.example.com", status: "operational", responseMs: 94 },
  { id: 3, name: "checkout.example.com", status: "slow", responseMs: 640 },
  { id: 4, name: "docs.example.com", status: "operational", responseMs: 121 }
];

export const featuresSection = {
  title: "Everything you need to stay online",
  intro: "Eight tools that work together, so you can find a problem, fix it and tell your customers."
};

// The categories shown as filter buttons (the "All" button is added by the component)
export const featureCategories: FeatureCategory[] = ["Monitoring", "Alerts", "Reporting"];

export const features: Feature[] = [
  {
    id: 1,
    icon: "⏱️",
    title: "30-second checks",
    description: "Monitor websites, APIs and ports as often as every 30 seconds.",
    category: "Monitoring"
  },
  {
    id: 2,
    icon: "🌍",
    title: "12 global regions",
    description: "Confirm an outage from several places, so one slow network never wakes you up.",
    category: "Monitoring"
  },
  {
    id: 3,
    icon: "🔒",
    title: "SSL expiry checks",
    description: "Get a warning 30 days before a certificate expires.",
    category: "Monitoring"
  },
  {
    id: 4,
    icon: "🔔",
    title: "Smart alerts",
    description: "Send alerts to email, Slack or SMS, and escalate if nobody replies.",
    category: "Alerts"
  },
  {
    id: 5,
    icon: "📟",
    title: "On-call schedules",
    description: "Rotate who gets paged, with overrides for holidays and days off.",
    category: "Alerts"
  },
  {
    id: 6,
    icon: "📄",
    title: "Public status pages",
    description: "Share live status with your customers on a page that matches your brand.",
    category: "Reporting"
  },
  {
    id: 7,
    icon: "📈",
    title: "Performance trends",
    description: "Track response times and spot slowdowns before they become outages.",
    category: "Reporting"
  },
  {
    id: 8,
    icon: "🧾",
    title: "Incident timeline",
    description: "Every outage is logged with its cause, its duration and who fixed it.",
    category: "Reporting"
  }
];

export const statisticsSection = {
  title: "Trusted to watch what matters"
};

export const statistics: Statistic[] = [
  { id: 1, value: "99.99%", label: "Platform uptime over the last 12 months" },
  { id: 2, value: "40,000+", label: "Websites and APIs monitored" },
  { id: 3, value: "28 sec", label: "Average time to the first alert" },
  { id: 4, value: "12", label: "Monitoring regions worldwide" }
];

export const insightsSection = {
  title: "Latest Insights",
  intro: "Sample posts loaded live from the JSONPlaceholder API every time the page opens."
};

export const testimonialsSection = {
  title: "Teams sleep better with Beacon"
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Amna Raza",
    designation: "Engineering Manager",
    company: "Kite Commerce",
    quote:
      "We used to learn about outages from customers. Now Beacon tells us within half a minute, and we are usually fixing it before anyone notices."
  },
  {
    id: 2,
    name: "Daniel Ortiz",
    designation: "Founder",
    company: "Pixel Harbor",
    quote:
      "Setting up took two minutes. The status page alone saved us dozens of support emails during our last incident."
  },
  {
    id: 3,
    name: "Mei Tanaka",
    designation: "DevOps Engineer",
    company: "Lumen Health",
    quote:
      "Checking from many regions removed our false alarms. When Beacon pages me, it is a real problem."
  }
];

export const faqSection = {
  title: "Frequently asked questions",
  intro: "Can't find your answer here? Send us a message below."
};

export const contactSection = {
  title: "Talk to the Beacon team",
  intro: "Questions about plans, setup or a custom quote? Fill in the form and we will reply within one working day."
};

export const cta = {
  title: "Stop hearing about outages from your customers.",
  description: "Create your first monitor in under two minutes. Free for 14 days.",
  buttonLabel: "Create free account"
};

export const footerLinkGroups: LinkGroup[] = [
  {
    id: 1,
    title: "Product",
    links: [
      { id: 1, label: "Features", href: "#features" },
      { id: 2, label: "Results", href: "#results" },
      { id: 3, label: "Insights", href: "#insights" },
      { id: 4, label: "Testimonials", href: "#testimonials" },
      { id: 5, label: "FAQ", href: "#faq" }
    ]
  },
  {
    id: 2,
    title: "Resources",
    links: [
      { id: 1, label: "Documentation", href: "#top" },
      { id: 2, label: "System status", href: "#top" },
      { id: 3, label: "Contact", href: "#contact" }
    ]
  }
];
