# A.S. Purab — portfolio

Static portfolio (a homepage plus one case-study page per client project) built with [Astro](https://astro.build), in a "blueprint" style: a navy drawing sheet with white linework and one cyan accent.

## Edit the content

Everything the page says lives in `src/data/site.ts`:

- `site`: name, title, description, résumé link
- `contact`: email, WhatsApp and profile links
- `work`: re-exported from `src/data/work/` (one file per client case study)
- `builds` and `earlier`: smaller and older projects
- `services`, `capabilities`, `history`

Screenshots live in `src/assets/work/` and `src/assets/earlier/`; Astro converts them to WebP at build time. To swap one, replace the file and keep the name.

The page, the structured data (`src/data/schema.ts`), `sitemap.xml` and `llms.txt` are all generated from that file, so they stay in step.

## Case studies

Each client project has a page at `/work/<slug>`, built from its file in `src/data/work/`: brief, role, key decisions, system diagram, screens, stack and outcome.

### Screenshots

Drop screenshots into `src/assets/work/<slug>/` named `<group>-<nn>-<name>.png`, where group is `web`, `admin`, `desktop` or `mobile`. They appear in the page's Screens gallery automatically, grouped and in name order. Captions come from the `captions` map in the case-study file.

Rules: desktop browser at 1440×900, page area only (no browser bars), PNG. Use demo data only, and blur any real customer names, emails or phone numbers.

Still needed from Purab (the mobile and desktop app screens are already captured from mock data):

| Project | Files |
|---|---|
| `crownvo` | `web-05-platform-admin` (the admin app wouldn't start locally) |
| `litelancer` | `web-01-freelancer-dashboard`, `web-02-contract-hourly`, `web-03-client-dashboard`, `web-04-proposals`, `web-05-chat`, `admin-01-kyc-or-disputes-queue` |
| `qagoj` | `web-01-dashboard`, `web-02-invoice-editor`, `web-03-pdf-preview`, `web-04-documents-list`, `mobile-02-documents`, `mobile-03-pdf`, `mobile-04-attendance`, `mobile-05-profile` (phone screenshots are fine) |
| `kolapata` | `web-01-menu`, `web-02-cart-addons`, `web-03-checkout-otp-zone`, `web-04-order-tracking`, `admin-01-dashboard`, `admin-02-orders`, `admin-03-order-invoice-pdf`, `admin-04-menu-editor` |
| `menonkhan` | `web-01-store`, `web-02-beat-licence`, `web-03-checkout`, `admin-01-dashboard`, `admin-02-orders`, `admin-03-invoice-pdf`, `admin-04-quotes-or-mailbox`, `admin-05-media` |

## Contact form

The form posts to `api/send-email.js`, a Vercel function that sends the message through EmailJS. It needs four environment variables in Vercel (Project → Settings → Environment Variables): `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY` and `EMAILJS_PRIVATE_KEY` (see `.env.example`). They are the same ones the old site used. The EmailJS template receives `name`, `email`, `message` and `time`.

The function only runs on Vercel (or with `vercel dev`); `astro dev` and `astro preview` don't serve `/api`, so the form shows its error message locally.

## Commands

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview
```

## Deploy

Vercel detects Astro automatically: build command `npm run build`, output `dist`. `vercel.json` adds caching and security headers. The live URL is set in `site.url` in `src/data/site.ts`; update it if the domain changes.

`public/og.jpg` and `public/og/<slug>.jpg` are the social share images: 1200×630 captures of the homepage hero and each case study's header. Retake them if those change.

The previous static site is kept locally in `old/` for reference and is not committed or deployed.
