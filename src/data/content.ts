// All the text and numbers of the landing page live here.
// The components do not contain this content, they receive it through props.

// ---------- Types: the shape of each kind of data ----------

export interface NavLink {
  label: string
  href: string
}

export interface HeroContent {
  heading: string
  description: string
  primaryButton: string
  secondaryButton: string
}

export interface Feature {
  id: number
  icon: string
  title: string
  description: string
  isNew?: boolean // optional: only some features have this
}

export interface Statistic {
  id: number
  value: number
  suffix: string
  label: string
}

export interface Testimonial {
  id: number
  name: string
  designation: string
  description: string
}

// ---------- Data ----------

export const brand = {
  name: 'Orbitly',
  tagline: 'The workspace where teams plan, track and ship together.',
}

export const navLinks: NavLink[] = [
  { label: 'Features', href: '#features' },
  { label: 'Why Orbitly', href: '#stats' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export const heroContent: HeroContent = {
  heading: 'Plan smarter. Ship faster. Stay in sync.',
  description:
    'Orbitly brings your tasks, deadlines and team conversations into one clear workspace, so nothing slips through the cracks and everyone knows what comes next.',
  primaryButton: 'Get started free',
  secondaryButton: 'Watch demo',
}

export const features: Feature[] = [
  {
    id: 1,
    icon: '⚡',
    title: 'Lightning-fast boards',
    description: 'Organise work on flexible boards that update instantly for everyone on the team.',
  },
  {
    id: 2,
    icon: '🔔',
    title: 'Smart reminders',
    description: 'Get gentle nudges before a deadline, so important tasks never get forgotten.',
  },
  {
    id: 3,
    icon: '👥',
    title: 'Team collaboration',
    description: 'Comment, assign and share files in one place instead of across ten different apps.',
  },
  {
    id: 4,
    icon: '📊',
    title: 'Live analytics',
    description: 'See progress, workload and bottlenecks at a glance with clear, simple charts.',
  },
  {
    id: 5,
    icon: '🔒',
    title: 'Secure by default',
    description: 'Your data is encrypted and you decide exactly who can see and edit each project.',
  },
  {
    id: 6,
    icon: '🔌',
    title: 'Easy integrations',
    description: 'Connect the tools you already use, from calendars to chat and cloud storage.',
    isNew: true,
  },
]

export const statistics: Statistic[] = [
  { id: 1, value: 12000, suffix: '+', label: 'Teams worldwide' },
  { id: 2, value: 3.5, suffix: 'M', label: 'Tasks completed' },
  { id: 3, value: 98, suffix: '%', label: 'Customer satisfaction' },
  { id: 4, value: 24, suffix: '/7', label: 'Friendly support' },
]

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Amina Rahman',
    designation: 'Product Manager, Brightloop',
    description:
      'We replaced three tools with Orbitly. Our weekly planning meeting went from an hour to fifteen minutes.',
  },
  {
    id: 2,
    name: 'Daniel Carter',
    designation: 'Engineering Lead, Northwave',
    description:
      'The boards are fast and the reminders actually work. Our team has not missed a release date since we switched.',
  },
  {
    id: 3,
    name: 'Sofia Alvarez',
    designation: 'Founder, Petal Studio',
    description:
      'As a small team we needed something simple. Orbitly was set up in an afternoon and everyone just got it.',
  },
]

export const footerLinks: NavLink[] = [
  { label: 'Features', href: '#features' },
  { label: 'Why Orbitly', href: '#stats' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Get started', href: '#get-started' },
]
