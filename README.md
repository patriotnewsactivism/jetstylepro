# JetStylePro

Website for pianist and keyboardist Jason Erik Thompson, built with Vite, React, and TypeScript.

## Content

- Edit wording, services, media slots, and dates in `src/content.ts`.
- Items marked `isSample: true` show a Sample badge on the page.
- Images live in `src/assets/`.
- The booking form in `src/BookingForm.tsx` only validates entries in the browser. It does not send anything.

## Development

```bash
npm install
npm run dev     # local development server
npm run build   # type-check and production build in dist/
npm run preview # serve the production build
npm run lint
```
