# Yggdrasil — France Serafica Portfolio

Personal portfolio built with React 19, React Router 8, Tailwind CSS 4, and Vite 8.

## Prerequisites

- Node.js 20+ (tested on v22)
- npm 10+

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Scripts

| Command                | Description                          |
| ---------------------- | ------------------------------------ |
| `npm run dev`          | Start local Vite development server  |
| `npm run build`        | Build production bundle into `dist/` |
| `npm run preview`      | Preview the production build locally |
| `npm run lint`         | Run ESLint across the repository     |
| `npm run format`       | Format source files with Prettier    |
| `npm run format:check` | Verify Prettier formatting           |

## Project Structure

```text
public/
  _redirects                SPA rewrite rule for Netlify
  apple-touch-icon.png      Touch icon
  favicon-32x32.png         Browser favicon
  og-image.webp             Social share preview image
  portfolio-profile.webp    Hero portrait
  robots.txt                Crawler rules
  sitemap.xml               Route map (update domain before deploy)
  yggdrasil-background.webp Hero background artwork
  yggdrasil-logo.webp       Header logo
src/
  components/
    general/                Container, Footer, Layout, Navigation, PageHeader, SeoMeta
    Home/                   Hero section
    Projects/               ProjectCard component
  data/                     Portfolio content (about, projects, site, skills)
  pages/                    Route components (Home, About, Skills, Projects, Contact, NotFound)
  App.jsx                   Lazy-loaded routes wrapped in Layout
  index.css                 Tailwind CSS 4 theme tokens and base styles
```

## Customizing Content

1. Update site profile, CV path, and social links in `src/data/site.js`.
2. Add your CV PDF to `public/` and set `cvUrl` in `src/data/site.js`.
3. Update `src/data/about.js`, `src/data/skills.js`, and `src/data/projects.js`.
4. Add `VITE_WEB3FORMS_KEY` and `VITE_CONTACT_EMAIL` in `.env` (or host environment variables) to enable the contact form.
5. Replace `https://example.com` in `public/sitemap.xml` and `src/data/site.js` with your production domain.

## Deployment

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **SPA fallback:** `public/_redirects` handles Netlify; `vercel.json` handles Vercel; Cloudflare Pages serves `index.html` automatically when no `_redirects` conflict exists (keep or adjust per host).
- Run `git pull` before pushing changes to `main`.
