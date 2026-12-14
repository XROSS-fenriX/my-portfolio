# Portfolio Improvement Plan

Stack: React 19, React Router 8, Vite 8, Tailwind CSS 4. Reviewed on 2026-11-30.

## 1. Current State

| Area             | Status                                                                  |
| ---------------- | ----------------------------------------------------------------------- |
| Routes           | `/`, `/about`, `/projects`, `/contact`, `/skills`                       |
| Implemented      | Navigation, Container, Hero (placeholder text)                          |
| Placeholder only | About, Skills, Projects, Contact (each renders its name)                |
| Dead code        | `src/App.css` (Vite template styles, never imported)                    |
| Version control  | No `.git` folder in the workspace; no remote or deployment config found |

## 2. Issues Found

### Critical (breaks production or hurts users)

1. **Asset paths use `/public/...`** (`Navigation.jsx`, `Hero.jsx`). Vite serves `public/` files from the root, so `/public/x.svg` works in dev but fails in the production build. Use `/x.svg`.
2. **Oversized assets.** `Yggdrassil Logo.svg` is 14 MB, `portfolio-profile.svg` 4.9 MB, `yggdrassil-background.svg` 2.2 MB. The logo loads on every page. Likely embedded raster data or unoptimized paths. Re-export as optimized SVG (SVGO) or WebP/AVIF; target logo < 20 KB, others < 300 KB.
3. **No SPA fallback on the host.** Direct loads of `/about` return 404 on static hosts. Add a rewrite rule for the chosen host (see section 4).
4. **"Download CV" button does nothing.** Add the PDF to `public/` and make it an `<a href download>`.

### High

5. **Placeholder content.** Hero shows "Text Here"; four pages are stubs. Debug styling remains (`border border-red-500`, `h-200`).
6. **File names with spaces and a typo** (`Yggdrassil Logo.svg`, alt "Ygdrassil"). Rename to `yggdrasil-logo.svg` and fix alt text.
7. **Basic SEO and metadata missing.** `<title>` is "my-portfolio"; no description, Open Graph tags, theme color, or `robots.txt`/`sitemap.xml`.
8. **Accessibility.**
   - Navigation has no active-link state (use `NavLink` with `aria-current`).
   - No skip link, no `<main>` landmark, no focus-visible styles.
   - Hero `<img>` alt text should describe the image, and the background SVG is decorative.
   - Verify color contrast of `#FCA311` buttons and body text (WCAG AA).
9. **Navigation is not responsive.** Four links, logo, and button sit in one row with no mobile menu.

### Medium

10. **Hard-coded colors** (`#E5E5E5`, `#FCA311`, `#fca211bf`) repeat in components. Define them as theme tokens in `index.css` using Tailwind 4 `@theme`.
11. **`Container` outputs `"undefined"`** in the class list when `className` is missing. Default it to `""`.
12. **Unused `max-w-400`/`h-200` utilities** rely on Tailwind 4's spacing scale; confirm they are intended, and replace with explicit values or tokens.
13. **Redundant `<Link to={"/"}>` syntax.** Use `to="/"`.
14. **No layout component.** `Navigation` is rendered in `App`; add a `Layout` with `Outlet`, `main`, and a footer so pages stay thin.
15. **No 404 route.** Add a catch-all `*` route.
16. **Route-level code splitting.** Use `React.lazy` once pages hold real content.
17. **Project data is not separated from UI.** Store projects and skills in `src/data/*.js` and render from arrays.
18. **Documentation and tooling.**
    - `README.md` is the unmodified Vite template.
    - `package.json` name/version are defaults.
    - `.gitignore` lists unrelated folder names (`serafica`, `student-api`, ...); remove them.
    - Add Prettier and an `npm run format` script; no tests or CI exist.

### Low

19. Delete `src/App.css` and unused `public/icons.svg` if still unused.
20. Add a favicon set (PNG, apple-touch-icon) beyond `favicon.svg`.
21. Add the `lang`-correct, descriptive page titles per route.

## 3. Work Plan

### Phase 1: Fix and clean (1 day)

- Fix asset paths, rename files, optimize SVGs (SVGO) or convert to WebP.
- Delete `App.css`; fix `Container`; remove debug styles and unrelated `.gitignore` entries.
- Add theme tokens and `NavLink` active states.
- Done when: `npm run build` and `npm run lint` pass, and total transfer for `/` is < 1 MB.

### Phase 2: Structure (1 day)

- Add `Layout` (header, `main`, footer), 404 page, per-route titles (`<title>` via React 19 document metadata).
- Make the navigation responsive (mobile menu button, keyboard accessible).
- Create `src/data/` for projects and skills.

### Phase 3: Content (2–3 days)

- Hero: name, role, short summary, two calls to action (Projects, Contact).
- About: short bio, education, experience.
- Skills: grouped list from data file.
- Projects: cards with image, description, stack, live and source links.
- Contact: email link, social links, and a form via Formspree or Web3Forms (free tiers) with validation and spam protection (honeypot).
- Attach CV PDF to the button.

### Phase 4: Quality (1 day)

- SEO: meta description, Open Graph/Twitter image, `robots.txt`, `sitemap.xml`.
- Accessibility pass: axe DevTools, keyboard-only walkthrough, contrast check.
- Lighthouse targets on mobile: Performance ≥ 90, Accessibility 100, Best Practices ≥ 95, SEO 100.
- Add Prettier and a GitHub Actions workflow (install, lint, build).

### Phase 5: Deploy

1. Initialize or clone the repo; run `git pull` before every push.
2. Choose a free host: **Cloudflare Pages**, **Netlify**, or **Vercel**. All support Vite and SPA rewrites.
3. Configure: build `npm run build`, output `dist`, Node LTS.
4. SPA fallback: Netlify `public/_redirects` with `/* /index.html 200`; Cloudflare Pages needs no extra file; Vercel `vercel.json` rewrite.
5. Push to `main`, confirm the deployed site matches local, then test every route by direct URL.

## 4. Open Questions

- Which repository and host does the deployed version use? Neither is visible in the workspace (no `.git` folder).
- Is the 14 MB logo the final artwork? Provide the source file if a clean export is possible.
- Should the site stay single-language, and is a blog or dark mode in scope? (Not planned; excluded to avoid extra work.)

## 5. Acceptance Checklist

- [x] `npm run lint` and `npm run build` pass with no warnings
- [x] No `/public/` prefix in asset URLs
- [x] Every image < 300 KB; logo < 20 KB (`yggdrasil-logo.webp` 13.7 KB, `portfolio-profile.webp` 62.5 KB, `yggdrasil-background.webp` 140.3 KB)
- [ ] All five routes and 404 work on direct load in production (pending deploy; SPA rewrites added in `public/_redirects` and `vercel.json`)
- [ ] CV downloads (pending CV PDF placement in `public/` and setting `cvUrl` in `src/data/site.js`)
- [ ] Lighthouse targets met (pending live/browser audit)
- [x] README describes setup, scripts, and deployment
- [ ] Changes pulled, merged, pushed, and verified on the deployed site (blocked: no `.git` remote or deployment host configured in workspace)
