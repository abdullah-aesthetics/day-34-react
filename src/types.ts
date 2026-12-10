// ---------- Shared types ----------
// These interfaces describe the shape of the data in src/data/content.ts.
// Components import them to type their props.

export interface NavLink {
  id: number;
  label: string;
  href: string;
}

export interface ButtonLink {
  label: string;
  href: string;
}

// The categories used by the filter buttons in the features section
export type FeatureCategory = "Monitoring" | "Alerts" | "Reporting";

// The filter can also be "All" (no category selected)
export type FeatureFilter = FeatureCategory | "All";

export interface Feature {
  id: number;
  icon: string;
  title: string;
  description: string;
  category: FeatureCategory;
}

export interface Statistic {
  id: number;
  value: string;
  label: string;
}

export interface Testimonial {
  id: number;
  name: string;
  designation: string;
  company: string;
  quote: string;
}

// A union type: a monitor can only be in one of these two states.
export type MonitorStatus = "operational" | "slow";

export interface Monitor {
  id: number;
  name: string;
  status: MonitorStatus;
  responseMs: number;
}

export interface LinkGroup {
  id: number;
  title: string;
  links: NavLink[];
}

export interface Faq {
  id: number;
  question: string;
  answer: string;
}

// ---------- Contact form ----------
export interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// "name" | "email" | "subject" | "message"
export type FieldName = keyof ContactValues;

// An error message for some of the fields (not necessarily all of them)
export type ContactErrors = Partial<Record<FieldName, string>>;
