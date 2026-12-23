# Ashritha Supermarket

A responsive, frontend-only corporate and brand website built to the Ashritha Supermarket Feature Blueprint v2.0. This is an informational brand experience for discovering the supermarket, its six core grocery departments, in-store storytelling and store-directory samples.

## Scope

- Next.js App Router, strict TypeScript and Tailwind CSS.
- Static export to `out/` with no backend or credentials.
- Routes: `/`, `/departments/`, `/experience/`, `/stores/`, `/about/`, `/contact/`, `/privacy/`.
- Centralised static content in `lib/data.ts`.
- Store search by name/area, with two explicitly fictional sample listings.
- Accessible responsive navigation, visible focus, skip link, reduced-motion support and semantic page structure.
- Vitest unit tests and Playwright browser acceptance tests.

## Explicit exclusions

No product/SKU catalogue, pack-size selectors, product prices, promotions engine, shopping list, ingredient checklist, cart, local storage, accounts, login, checkout, payments, online ordering, delivery, pickup, reservations, order tracking, backend APIs, database, CRM, admin dashboard, inventory, supplier management, contact/lead forms, chatbot, tracking or analytics.

## Requirements

- Node.js 20.9 or newer
- npm

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Open http://localhost:3000.

## Type check

```bash
npm run lint
```

## Unit tests

```bash
npm test
```

## Browser tests

The browser suite checks route loading and refresh, store name/area filtering and empty state, mobile-menu keyboard operation, footer navigation, skip-link focus, page metadata, custom 404 handling, and horizontal overflow on every primary route at 360px, 390px, 768px and 1440px.

Install the browser once:

```bash
npx playwright install chromium
```

Run browser tests:

```bash
npm run test:e2e
```

## Static production build

```bash
npm run build
```

The static website is generated in `out/`. This project uses Next.js static export, so `next start` is not used.

## Preview static export

```bash
npm run preview
```

Or use `npm start`; both commands serve the exported `out/` folder. Open the local URL printed in the terminal.

## Content and publication notes

`lib/data.ts` centralises department, editorial, navigation, pillar and sample-store content. Demo Market A and Demo Market B are fictional examples and must not be represented as actual branches. The contact and privacy pages clearly identify information that requires client verification or approval. No real addresses, phone numbers, hours, map pins, awards, certifications, sourcing claims, management details or company history have been invented.

The Unsplash image URLs are illustrative photography references; confirm usage rights and replace/approve assets before publication. The privacy notice is draft informational copy and requires client approval. The site includes page-specific metadata and a shared title/description template. Confirm final metadata and policy copy before publication.

## Screenshots

Capture screenshots from the running website after `npm run dev` or `npm run preview`:

```bash
npx playwright screenshot --viewport-size="1440,1000" http://127.0.0.1:3000 desktop.png
npx playwright screenshot --viewport-size="390,844" http://127.0.0.1:3000 mobile.png
```

Save the resulting files in a `screenshots/` folder before submission. Screenshots must be captured from the actual running build; do not use mockups as evidence.
