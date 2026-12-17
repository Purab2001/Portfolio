# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```sh
npm run dev       # http://localhost:4321
npm run build     # static build to dist/ — also the only check: there is no linter or test suite
npm run preview   # serve dist/
```

`api/send-email.js` only runs on Vercel (or `vercel dev`). Under `astro dev`/`astro preview` the contact form always shows its error state; test the handler by importing it in Node with a mock `req`/`res`.

Pushing to `main` deploys to production (https://www.abirshahadatpurab.me) through Vercel's Git integration. `vercel.json` permanently redirects the old `purab-webfolio.vercel.app` host there.

## Architecture

A static Astro site: a homepage plus one case-study page per client project. Everything is generated from typed data, so most content changes are data edits, not template edits.

- **Content lives in data, not templates.** `src/data/site.ts` holds homepage content (`site`, `contact`, `nav`, `builds`, `earlier`, `services`, `capabilities`, `history`) and re-exports `work` from `src/data/work/`. Each client project is one file there (`crownvo.ts`, …) typed by `CaseStudy` in `work/types.ts`; `work/index.ts` sets their order, which also drives the prev/next pager and sheet numbers.
- **One source feeds every output.** `index.astro`, `pages/work/[slug].astro` (`getStaticPaths` over `work`), `data/schema.ts` (JSON-LD `@graph`: WebSite/ProfilePage/Person/ItemList on the homepage, plus Article/BreadcrumbList from `buildCaseSchema` on case pages), and the `sitemap.xml.ts`, `robots.txt.ts`, `llms.txt.ts` and `llms-full.txt.ts` endpoints all read the same data. `faq` in `site.ts` feeds the visible FAQ sheet, the FAQPage schema and `llms.txt` at once, so an edit there changes all three. Adding a case study means adding its data file and cover; routes, sitemap and schema follow.
- **Screenshot galleries are file-driven.** `src/lib/screens.ts` eager-globs `src/assets/work/<slug>/*`. The filename `<group>-<nn>-<name>` (group: `web` | `admin` | `desktop` | `mobile`) decides grouping, order and phone framing; captions come from the case study's `captions` map keyed by filename. Missing files are skipped, never shown as placeholders. Covers are `src/assets/work/<slug>.png`.
- **`SystemDiagram.astro`** renders the three-layer diagram (apps / services / data & infra) from `CaseStudy.system`; it is shared by the homepage cards and the case pages. `pending: true` boxes render dashed as "in development".
- **`Base.astro`** owns `<head>`: canonical URL (no trailing slash), per-page title/description/`ogImage`, and the JSON-LD passed in as `schema`.
- **Client JS (`src/scripts/main.ts`) is progressive enhancement only**: nav highlight driven by `[data-section]` / `[data-nav]` (also updates the `[data-sheet]` counter), reveal-on-scroll (off under reduced motion), the `<dialog>` lightbox for `[data-lightbox]` links, and the contact form's `fetch` to `/api/send-email`. Pages must still work without it.
- **Styles are one file**, `src/styles/global.css`, inlined into every page (`inlineStylesheets: 'always'`). The "Blueprint" design uses the CSS variables in `:root` (navy `--bg`, `--ink`, `--soft`, `--dim`, `--line`, one cyan `--accent`) with Chivo / Chivo Mono. Keep to that palette; no gold or extra accent colours.
- **Contact form**: `api/send-email.js` validates input, drops honeypot (`company`) submissions, and calls the EmailJS REST API with four `EMAILJS_*` env vars set in Vercel (see `.env.example`). The EmailJS template receives `name`, `email`, `message`, `time`.

## Content rules

- Case-study text must stay factual. Roles are as the owner confirmed: Crownvo, product design + frontend architecture + some backend in a 2-person team (a senior led most backend and the mail server); Kolapata, all frontend + shared backend/deploy/testing in a 2-person team; Qagoj, the mobile app only (not the website or API); Litelancer and Menon Khan, solo. Don't add metrics, user counts or outcomes the repos don't support.
- Name products, never the clients behind them. Mobile apps are not in the stores yet; describe them as in development.
- Screenshots must show demo/mock data only.
- Share images (`public/og.jpg`, `public/og/<slug>.jpg`, 1200×630) are static captures of the homepage hero and each case page header. Retake them when those headers change (for example, headless Chrome at 1200×630, then convert to JPEG).
- `site.url` in `site.ts` is the canonical origin used by `astro.config.mjs`, canonicals, schema and the sitemap. Change it there if the domain moves.
