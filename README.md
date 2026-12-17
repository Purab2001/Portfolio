# Abir Shahadat Purab — Portfolio

Personal portfolio of Abir Shahadat Purab, full-stack developer for web, mobile and desktop apps.

**Live:** [abirshahadatpurab.me](https://www.abirshahadatpurab.me)

Built with [Astro](https://astro.build) in a "blueprint" style: a navy drawing sheet with white linework and one cyan accent. Every section is numbered like a sheet in a set of technical drawings.

## What's in it

- **Homepage**: hero, client work with system diagrams, other builds, capabilities, history, FAQ and a contact form.
- **Case studies**: one page per client project at `/work/<slug>`. Each covers the brief, my role, key decisions, the system diagram, a screenshot gallery with a full-size viewer, the stack and the outcome.
- **Contact form**: sends messages through EmailJS from a Vercel function, so the keys never reach the browser.
- **SEO, AEO and GEO**: per-page titles, descriptions and share images; JSON-LD structured data (Person, FAQPage, Article, BreadcrumbList); `sitemap.xml`; a `robots.txt` that explicitly allows AI search crawlers; and `llms.txt` plus `llms-full.txt` for AI assistants.
- **Accessibility**: one `h1` per page, alt text on every image, keyboard-friendly viewer, and no animation for people who prefer reduced motion.

## Tech stack

- Astro 7, TypeScript, plain CSS
- Images optimised to WebP at build time with `astro:assets`
- Vercel for hosting and the serverless contact function
- EmailJS for email delivery

## Project structure

```
api/send-email.js        Vercel function for the contact form
public/                  favicons and social share images (og.jpg, og/<slug>.jpg)
src/
  assets/                portrait, project covers and screenshots
  components/            SystemDiagram.astro
  data/
    site.ts              all homepage content
    work/                one file per case study
    schema.ts            JSON-LD structured data
  layouts/Base.astro     <head>, meta tags and favicons
  lib/screens.ts         loads screenshot galleries from the asset folders
  pages/                 homepage, /work/[slug], sitemap, robots, llms.txt
  scripts/main.ts        nav highlight, reveal on scroll, lightbox, contact form
  styles/global.css      all styles
```

## Editing content

Everything on the homepage comes from `src/data/site.ts`:

- `site`: name, title, description and résumé link
- `contact`: email, WhatsApp and profile links
- `builds` and `earlier`: other and older projects
- `services`, `capabilities`, `history` and `faq` (the FAQ answers also feed the FAQPage schema and `llms.txt`, so keep them factual)

Case studies live in `src/data/work/`, one file per project, listed in order in `index.ts`. The page text, structured data, sitemap and `llms.txt` are all generated from these files, so they stay in step.

### Screenshots

- **Covers**: `src/assets/work/<slug>.png`. Replace the file and keep the name to swap one.
- **Galleries**: drop images into `src/assets/work/<slug>/`, named `<group>-<nn>-<name>.png`, where the group is `web`, `admin`, `desktop` or `mobile`. They appear on that project's page automatically, grouped and sorted by name. Captions come from the `captions` map in the project's file.
- Use demo data only, and blur any real names, emails or phone numbers.

## Contact form

The form posts to `api/send-email.js`, which sends the message through EmailJS. Set these four environment variables in Vercel (Project → Settings → Environment Variables), as listed in `.env.example`:

```
EMAILJS_SERVICE_ID
EMAILJS_TEMPLATE_ID
EMAILJS_PUBLIC_KEY
EMAILJS_PRIVATE_KEY
```

The EmailJS template receives `name`, `email`, `message` and `time`.

The function only runs on Vercel or with `vercel dev`. `astro dev` and `astro preview` don't serve `/api`, so locally the form shows its error message.

## Commands

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serves the build
```

## Deploy

Pushing to `main` deploys to Vercel. Vercel detects Astro automatically (build command `npm run build`, output `dist`), and `vercel.json` adds caching and security headers.

The canonical address is `https://www.abirshahadatpurab.me` (`site.url` in `src/data/site.ts`). The bare domain redirects to `www` in Vercel's domain settings, and `vercel.json` permanently redirects the old `purab-webfolio.vercel.app` address. If the domain changes, update `site.url` and that redirect. If the homepage hero or a case study's header changes, retake its share image (`public/og.jpg` or `public/og/<slug>.jpg`, 1200×630).
