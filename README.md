# Beacon landing page (Day 34 + Day 35 + Day 36)

A landing page for a fictional product, built with React, TypeScript and Vite (react-ts template).
Day 35 made it interactive with React state. Day 36 added real API data (Latest Insights).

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

## Latest Insights (Day 36)
Posts are fetched from `https://jsonplaceholder.typicode.com/posts?_limit=8` with `fetch()` inside `useEffect`.
- Loading (skeleton cards), success, empty and error states, shown one at a time
- Search by title (filtered posts are derived, not stored), Clear search
- Refresh button (re-runs the effect), request cancelled with `AbortController` on cleanup

To see the other states without breaking your internet, open the page with:
- `?insights=error` (wrong address, 404)
- `?insights=empty` (the API returns no posts)
- `?insights=slow` (2.5 second delay, to see the loading state)

## Structure
```
src/
  components/    one file per component
  data/          content.ts (page text and lists), faqs.ts (FAQ questions)
  services/      postService.ts (the API request and its error handling)
  utils/         validation.ts (email and contact form checks)
  examples/      JsxExamples.tsx (Day 34) and StateExamples.tsx (Day 35 practice, not used by the page)
  types/         landing.ts (landing page types), post.ts (Post and the request state)
  App.tsx        assembles the page and owns the state shared by several components
  App.css        styles for the components
  index.css      global styles
  main.tsx       entry point
```
