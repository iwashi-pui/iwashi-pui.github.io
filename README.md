# iwashi_pui Official Website

**Connecting Ideas. Creating the Future.**

The public personal website of iwashi_pui, built with Astro and TypeScript.

## Website

- Production URL: https://iwashi-pui.github.io/
- Japanese: https://iwashi-pui.github.io/ja/
- English: https://iwashi-pui.github.io/en/

The root page automatically selects Japanese or English based on the visitor's browser language. Both language versions have independent routes and content.

## Sections

- Home
- About / Profile
- Activities
- Projects
- Announcements
- Gallery
- Links

## Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Run the type and content checks and build the static website:

```bash
npm run check
npm run build
```

The production files are generated in `dist/`.

## Deployment

The `Deploy to GitHub Pages` workflow builds the site and deploys `dist/` whenever changes are pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Roadmap

The first milestone is the public bilingual website. A secure administration area, database-backed content editing, and media uploads are planned as later phases. Never commit credentials, API keys, or private user data to this repository.
