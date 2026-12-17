import img from '../../assets/work/menonkhan.png';
import type { CaseStudy } from './types';

export const menonkhan: CaseStudy = {
  id: 'menonkhan',
  sheet: '02.5',
  name: 'Menon Khan',
  kind: 'Portfolio, music store and business admin for a composer',
  url: 'https://menonkhan.com/',
  img,
  imgAlt: 'Menon Khan home page: "Crafting emotion through music" over a recording studio photo',
  role: 'Design, frontend and backend',
  team: 'Solo',
  year: '2026',
  summary:
    'A public site for music, work, a blog and a store, paired with an admin dashboard that runs the business: content, beats and licences, orders, invoices, quotes, email and media.',
  system: {
    apps: [
      { name: 'Portfolio & store', tech: 'Next.js · NextAuth' },
      { name: 'Admin dashboard', tech: 'React · Vite' },
    ],
    services: [
      { name: 'Admin server', tech: 'Express · PDFs' },
      { name: 'Shared packages', tech: '6 × TypeScript' },
    ],
    data: [
      { name: 'PostgreSQL', tech: 'Prisma' },
      { name: 'Stripe', tech: 'payments' },
      { name: 'Docker · Coolify', tech: 'deployment' },
    ],
  },
  notes: [
    'Two apps share one PostgreSQL database and six internal TypeScript packages.',
    'Store with Stripe payments, plus invoice and licence PDFs generated on the server.',
    'Admin with a mailbox, quotes, a media library, customers and a calendar.',
  ],
  stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'NextAuth', 'Stripe', 'Express', 'Docker'],

  description:
    'Case study: Menon Khan, a composer’s portfolio and music store with a full business admin: orders, licences, invoices, quotes and email. Built solo.',
  platforms: 'Web',
  status: 'Live',
  tldr: [
    'A composer’s public site and music store, plus the admin that runs the business behind it.',
    'Beats are sold with licences; invoices and licence PDFs are generated automatically.',
    'Designed and built solo, as two apps sharing one database.',
  ],
  brief: [
    'An independent composer and singer needed more than a portfolio: a place to sell beats and services, take quote requests, and run orders, invoices, email and media without five separate tools.',
    'The public site presents the music and work; the admin handles the day-to-day business.',
  ],
  owned: ['Design of the public site and the admin', 'Both apps, the shared packages, the database and deployment'],
  decisions: [
    {
      title: 'Two apps, one database',
      context: 'The public site needs speed and search visibility; the admin needs rich, interactive tools.',
      decision: 'A Next.js site for visitors and a Vite + Express admin, both on one PostgreSQL database through Prisma.',
      why: 'Each app uses the right tool, and there is still only one source of truth for products, orders and customers.',
    },
    {
      title: 'Shared TypeScript packages',
      context: 'Both apps work with the same products, prices, orders and validation rules.',
      decision: 'Six internal packages hold the shared types, rules and helpers.',
      why: 'A price or licence rule changes in one place and both apps agree.',
    },
    {
      title: 'Paperwork generated, not typed',
      context: 'Every beat sale needs an invoice and a licence document.',
      decision: 'The admin server generates invoice and licence PDFs from order data.',
      why: 'No manual paperwork after a sale, and documents always match what was paid.',
    },
  ],
  systemNote:
    'Visitors use the Next.js site (NextAuth sign-in, Stripe payments). The owner uses the admin, whose Express server handles uploads, email and PDF generation. Both run in Docker on Coolify against one PostgreSQL database.',
  stackGroups: [
    { label: 'Public site', items: ['Next.js 16', 'React 19', 'NextAuth', 'Stripe'] },
    { label: 'Admin', items: ['React', 'Vite', 'Express', 'TanStack Table', 'Tiptap', 'React PDF'] },
    { label: 'Data & infra', items: ['PostgreSQL', 'Prisma', 'Nodemailer', 'Docker', 'Coolify'] },
  ],
  outcome: ['Live at menonkhan.com, with the public site, store and admin.'],
  captions: {
    'web-01-store': 'Store',
    'web-02-beat-licence': 'Beat with licence options',
    'web-03-checkout': 'Checkout',
    'admin-01-dashboard': 'Admin: dashboard',
    'admin-02-orders': 'Admin: orders',
    'admin-03-invoice-pdf': 'Admin: invoice PDF',
    'admin-04-quotes-or-mailbox': 'Admin: quotes and mailbox',
    'admin-05-media': 'Admin: media library',
  },
};
