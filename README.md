# Beacon landing page (Day 34 + Day 35)

A landing page for a fictional product, built with React, TypeScript and Vite (react-ts template).
Day 35 made it interactive with React state.

## Run it
```
npm install
npm run dev      # start the dev server
npm run build    # type-check with tsc, then build with Vite
npm run lint     # check the code with oxlint
```

## Interactive features (Day 35)
- Mobile navigation menu (open/close button, closes when a link is clicked or Escape is pressed)
- FAQ accordion (one answer open at a time, animated with CSS)
- Feature category filters + search, with an empty state
- Contact form with controlled inputs and validation
- Call-to-action buttons that open a free trial window (modal)

## Structure
```
src/
  components/    one file per component
  data/          content.ts (page text and lists), faqs.ts (FAQ questions)
  utils/         validation.ts (email and contact form checks)
  examples/      JsxExamples.tsx (Day 34) and StateExamples.tsx (Day 35 practice, not used by the page)
  types.ts       shared interfaces and types
  App.tsx        assembles the page and owns the state shared by several components
  App.css        styles for the components
  index.css      global styles
  main.tsx       entry point
```
