# Orbitly - Digital Product Landing Page

A multi-section landing page for a fictional workspace platform, built with React, TypeScript and Vite.
It was made to practise React components, props, TypeScript interfaces and rendering lists with `.map()`.

## Sections

- Navbar (brand, links, call-to-action button)
- Hero (heading, description, two buttons, product illustration)
- Features (six cards from one reusable component)
- Statistics (four reusable statistic cards)
- Testimonials (three cards rendered from an array)
- Call to action
- Footer

## Technologies

- React 19
- TypeScript
- Vite
- Plain CSS (no CSS framework)

## How to run

```
npm install
npm run dev
```

Then open the address shown in the terminal (usually http://localhost:5173).

To check that the project builds without errors:

```
npm run build
```

## Project structure

```
src/
  components/   one file per component (Navbar, HeroSection, FeatureCard, ...)
  data/
    content.ts  all text and numbers, plus the TypeScript interfaces for them
  App.tsx       puts the components together and passes them their data
  App.css       styles for the page
  index.css     colour variables and base styles
  main.tsx      starts the app
```

## How the data flows

`content.ts` holds the data. `App.tsx` imports it and passes it to the components as props.
Section components such as `FeaturesSection` use `.map()` to create one card component for each item,
with a unique `key` for every card.
