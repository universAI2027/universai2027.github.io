# UniversAI 2.0

A first conference website draft built with React, Material UI, and Vite, ready for static hosting on GitHub Pages.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (normally http://127.0.0.1:5173).

```sh
npm run build
npm run preview
```

The production output is `dist/`. Preview requires a web server; do not open `index.html` directly from disk.

## Edit the draft

- `src/content.js`: conference name, year, navigation, scientific themes, and inner-page text.
- `src/App.jsx`: shared header/footer, home page, and reusable inner-page layout.
- `src/styles.css`: responsive layout, colors, and illustration positioning.
- `src/OrbitGraphic.jsx`: interactive nebula and star-field illustration.
- `src/nebulaSky.js`: cached cloud texture and natural star distribution.
- `src/knossosMaze.js`: square labyrinth paths revealed near hovered stars.
- `src/main.jsx`: Material UI theme.
- `public/`: future images, documents, and the temporary favicon.

Update `index.html` as well when finalizing the conference title and search description.

The venue page uses the `venue` object in `src/content.js`. To replace the four photo placeholders, put photos in `public/venue/`, set each `photos` entry's `src` to a relative path such as `venue/exterior.jpg`, and add descriptive `alt` text. The gallery supports previous/next buttons, direct photo selection, and left/right arrow keys while its controls are focused. It does not advance automatically. Venue copy uses this site's conference name and dates, not the dates of the reference event.

Edit `communityGroups` in `src/content.js` to update invited speakers, the scientific organizing committee, and the local organizing committee independently. Each group has its own `members` list; an empty list shows "To be announced". Use `{ name: 'Name Surname', affiliation: 'Institution' }` for a bold name with a smaller, regular-weight affiliation aligned underneath. Plain name strings are also supported.

UniversAI 2.0 is a **working title inferred from the workspace name**. The event dates, venue, fees, deadlines, speakers, committees, and submission/registration services are unconfirmed. All are marked accordingly. Scientific themes and the code of conduct are draft copy for review. There are no payment or data-collection forms in this skeleton.

## Navigation

The navigation follows [TDEs and NTs in Crete 2026](https://sites.google.com/view/tdesandntsincrete2026/):

- Home
- Registration
- Abstract submission
- Program
- Practical Information
  - Talks and posters
  - Venue
  - Accommodation
  - Information about Crete
  - Code of conduct
- Circulars
  - Circular 1

The Crete page describes the island, Heraklion, its cultural and research institutions, the June climate, and arrival options by air and ferry. Its copy and four photo slots are independently editable in the `crete` object in `src/content.js`. Add images to `public/crete/` and set each photo's `src` (for example `crete/harbour.jpg`) and `alt`. Both destination and venue photos use `src/PhotoCarousel.jsx`. Travel links point to airport and operator information; timetables are not fixed in the conference copy.

Layout references: [ADBIS 2025](https://adbis2025.github.io/), [MDM 2026](https://mdm-2026.github.io/), [DOLAP](https://dolapworkshop.github.io/), and [EDBT/ICDT 2026](https://edbticdt2026.github.io/). The draft uses a conference masthead, clear section navigation, a scientific overview, and an important-dates sidebar with original styling and content. No reference images are bundled.

The current visual treatment is inspired by [Porto's Event demo](https://www.okler.net/previews/porto/13.1.0/demo-event.html): a tall charcoal masthead, bold and outlined typography, teal accents, pill buttons, a sticky dark header, and generous section spacing. Poppins is bundled locally through `@fontsource/poppins`; there is no external font request. The layout and CSS are original, and the conference content and navigation are preserved.

`src/OrbitGraphic.jsx` draws a natural-looking star field over soft nebular gas and dust. The cloud texture is generated once and reused, while stars vary in size, brightness, and color. Hover adds gentle twinkling and subtle depth. Animation runs only during interaction and its brief fade-out, pauses off-screen or in a hidden tab, and becomes a static highlight when reduced motion is preferred. Touch interaction keeps normal page scrolling. This is decorative procedural artwork, not a photograph of a specific nebula. It does not intercept links or buttons and requires no additional dependencies or image downloads.

Hover also reveals a delicate square labyrinth, inspired by [Knossian coin motifs documented by the Heraklion Archaeological Museum](https://ca.heraklionmuseum.gr/ca/pawtucket/index.php/Detail/objects/934). This is an original decorative interpretation. The path is strongest near the pointer and nearby stars, with slow travelling highlights. It disappears entirely after the hover fades; the underlying nebula and star composition are unchanged. Reduced-motion mode uses a static glow.

The primary navigation now follows Porto's single-page flow. Existing top-level page content is also presented as homepage sections; clicking a tab scrolls smoothly to its section, with Registration highlighted as the right-hand button. The transparent header contracts to a dark fixed bar on scroll and highlights the section in view. Practical Information and Circulars retain their dropdown subpages. The mobile drawer has expandable submenus, and reduced-motion preferences disable smooth scrolling. No conference copy has been rewritten for this change.

Section links such as `/#/?section=program` support reloads and browser history. Original direct routes such as `/#/program` still work. The back-to-top button appears after scrolling.

## Publish on GitHub Pages

1. Create a GitHub repository and push this project's files to its `main` branch, including `package-lock.json`. Do not commit `node_modules` or `dist`.
2. In the repository, go to **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Push to `main` or run **Deploy conference to GitHub Pages** from the Actions tab.
4. The deployment's URL appears in the completed Actions run and Pages settings.

The included `.github/workflows/deploy.yml` installs dependencies, builds, and deploys `dist`. It assumes the default branch is `main`; change the trigger if needed. See [GitHub's Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

Relative assets (`base: './'`) support both root domains and repository subpaths. Hash navigation (for example `/#/program` or `/universAI2027/#/program`) keeps refreshes and direct links working on GitHub Pages without server rewrites.

This workspace has not been connected to a GitHub repository or deployed. Replace the draft notices and review all event information before public launch. Photos, final branding, sponsor logos, and downloadable circulars can be added later.

## Browser checks

```sh
npm run test:e2e
```

The Playwright checks cover all 12 pages, navigation menus, refreshes, browser history, a missing-page state, mobile overflow, smooth section navigation, the shrinking header, keyboard navigation, and reduced-motion behavior. They serve the production build under `/universAI2.0/` to check GitHub Pages subpath behavior. Screenshots are saved in the ignored `test-results/` folder.

On Windows the checks use installed Microsoft Edge. On other systems, install Chromium once with `npx playwright install chromium` before running them. The preview server is stopped automatically after the checks.
