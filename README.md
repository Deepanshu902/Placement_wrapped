# Placement Wrapped 2026

A six-step placement questionnaire becomes an illustrated yearbook story and a downloadable recap card. Answers and draft progress stay in the browser. The sample story uses a separate profile.

## Run locally

Use Node.js 22. Install dependencies with `npm ci`, run `npm run dev`, then open http://localhost:3000.

## Verify

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npx playwright test
```

The browser tests use the production build. They cover draft recovery, backward navigation, classification, story playback, privacy controls, portrait and square PNG dimensions, and responsive overflow.

## Deploy

Import the repository into Vercel using the Next.js preset. Set `NEXT_PUBLIC_SITE_URL` to the public origin (including `https://`) before building to use the correct domain in search and social metadata. The Vercel production hostname is used when available. For local production serving, use `npm run build` followed by `npm start`.

## Content and data

- `lib/questions.ts`: questionnaire steps, inputs and validation
- `lib/personality.ts`: ordered first-match personality rules and palettes
- `lib/story.ts`: conditional chapters and commentary
- `components/Poster.tsx`: shared preview and export artwork
- `components/CardStudio.tsx`: visibility options, PNG rendering and sharing

Drafts can be removed under **Privacy & saved answers**. Shared links open the site without revealing answers. Native file sharing requires a supported browser and secure context; other browsers download the card.
