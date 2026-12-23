# Ashritha Supermarket — Final Submission Checklist

This checklist follows the Olentra Ashritha Supermarket Feature Blueprint v2.0.

## Implemented in this source package

- [x] Home, Departments, Experience, Stores, About, Contact and Privacy routes.
- [x] Six editorial departments: Produce; Rice and pulses; Dairy; Cooking essentials; Snacks; Home care.
- [x] Two fictional store samples, clearly labelled as demonstration entries.
- [x] Store search by name/area and an empty state.
- [x] Informational-only contact and draft privacy pages; no contact form.
- [x] Static Next.js export to `out/`.
- [x] TypeScript, reusable components and centralized static content.
- [x] Semantic layout, skip link, visible focus treatment and reduced-motion styles.
- [x] Required cream token corrected to `#FFFAEF`.
- [x] `npm start` and `npm run preview` serve the static `out/` export (not `next start`).
- [x] Expanded Playwright coverage for route refresh, store filtering, keyboard mobile navigation, footer navigation, skip-link focus, metadata, custom 404 and required viewport widths.

## Run before submitting

From the project folder:

```bash
npm install
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm start
```

Check the terminal output and resolve any failures before submission. The expanded browser suite is new and has not been run in this packaging environment.

## Capture required evidence

With the website running, capture real screenshots:

```bash
npx playwright screenshot --viewport-size="1440,1000" http://127.0.0.1:3000 desktop.png
npx playwright screenshot --viewport-size="390,844" http://127.0.0.1:3000 mobile.png
```

Create a `screenshots/` folder and place both files there. Capture the actual site; do not use mockups.

## Client approval still required

Before public launch, obtain approved logo/brand assets, verified store names/addresses/hours/facilities/contact channels, approved copy and privacy policy, and image usage approval. Fictional sample stores and illustrative Unsplash photography must remain clearly identified as samples until replaced with approved assets.

## Package note

Run `npm install` in the extracted project and retain the generated `package-lock.json` with the submission. This environment could not retrieve the npm registry to generate a fresh lockfile during packaging.
