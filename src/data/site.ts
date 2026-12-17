// Site-wide content. Client case studies live in ./work/ (one file each).
// The pages, structured data, sitemap and llms.txt are all built from these.
export { work } from './work';
export type { CaseStudy } from './work/types';
import pulakbeatz from '../assets/work/pulakbeatz.png';
import torkaqr from '../assets/builds/torka-qr-01.png';
import eazycart from '../assets/earlier/eazycart.webp';
import ascendai from '../assets/earlier/ascendai.webp';
import paynode from '../assets/earlier/paynode.webp';

export const site = {
  url: 'https://purab-webfolio.vercel.app',
  name: 'Abir Shahadat Purab',
  short: 'A.S. Purab',
  role: 'Product Engineer',
  title: 'Abir Shahadat Purab | Product Engineer: Web, Mobile & Desktop Apps',
  description:
    'Abir Shahadat Purab is a product engineer in Dhaka who designs and builds full-stack web, mobile and desktop apps: CRMs, marketplaces and SaaS platforms.',
  lead: 'I design and build software products end to end: web apps, mobile and desktop apps, and the APIs and servers behind them.',
  availability: 'Open to freelance projects and full-time roles.',
  location: 'Dhaka, Bangladesh',
  locale: 'en_US',
  ogImageAlt: 'Abir Shahadat Purab, product engineer, on a navy blueprint grid',
  resume: 'https://drive.google.com/uc?export=download&id=1W8qPuVGPiei-FxNkIHyhPjw7GC4V2Bb1',
};

export const contact = {
  email: 'a.s.purab0@gmail.com',
  whatsapp: '8801626868986',
  whatsappLabel: '+880 1626-868986',
  github: 'https://github.com/Purab2001',
  linkedin: 'https://www.linkedin.com/in/a-s-purab',
  x: 'https://x.com/A_S_Purab',
};

export const nav = [
  { id: 'work', label: 'Work', sheet: '02' },
  { id: 'builds', label: 'Builds', sheet: '03' },
  { id: 'capabilities', label: 'Capabilities', sheet: '04' },
  { id: 'history', label: 'History', sheet: '05' },
  { id: 'contact', label: 'Contact', sheet: '06' },
];

export type Build = {
  name: string;
  kind: string;
  stack: string;
  img?: ImageMetadata;
  imgAlt?: string;
  live?: string;
  code?: string;
  note?: string;
  phone?: boolean;
};

export const builds: Build[] = [
  {
    name: 'Pulak Beatz',
    kind: 'Portfolio site for a music producer, with SEO and AI-search setup',
    stack: 'Astro · TypeScript · JSON-LD',
    img: pulakbeatz,
    imgAlt: 'Pulak Beatz portfolio home page with a stage photo of the musician',
    live: 'https://pulakbeatz.vercel.app/',
  },
  {
    name: 'Torka QR',
    kind: 'QR code app for iOS and Android with its own API',
    stack: 'Expo · React Native · Laravel',
    img: torkaqr,
    imgAlt: 'Torka QR app home screen with quick create and scan shortcuts and featured templates',
    phone: true,
    note: 'In development',
  },
];

export const earlier: Build[] = [
  {
    name: 'EazyCart',
    kind: 'Multi-vendor marketplace with seller stores and Stripe',
    stack: 'Next.js · Prisma · PostgreSQL · Clerk · Stripe',
    img: eazycart,
    imgAlt: 'EazyCart storefront home page',
    live: 'https://geteazycart.vercel.app',
    code: 'https://github.com/Purab2001/EazyCart',
  },
  {
    name: 'AscendAI',
    kind: 'AI tools for writing, images and resume review',
    stack: 'React · Express · Gemini API · Cloudinary · Clerk',
    img: ascendai,
    imgAlt: 'AscendAI home page',
    live: 'https://ascend-ai-2025.vercel.app',
    code: 'https://github.com/Purab2001/AscendAI',
  },
  {
    name: 'Paynode',
    kind: 'Employee management and payroll with role-based dashboards',
    stack: 'React · Express · MongoDB · Firebase · Stripe',
    img: paynode,
    imgAlt: 'Paynode home page',
    live: 'https://paynode-2025.web.app',
    code: 'https://github.com/Purab2001/Paynode_client',
  },
];

export const services = [
  { code: 'S1', name: 'SaaS platforms & dashboards', text: 'Multi-tenant apps, admin consoles, billing and roles.' },
  { code: 'S2', name: 'Marketplaces & stores', text: 'Listings, checkout, payments, orders and invoices.' },
  { code: 'S3', name: 'Mobile apps', text: 'iOS and Android apps with Expo and React Native.' },
  { code: 'S4', name: 'Desktop apps', text: 'Cross-platform desktop tools with Electron.' },
  { code: 'S5', name: 'Fast marketing sites', text: 'Astro or Next.js sites, set up for search.' },
];

export const capabilities = [
  { code: 'WEB', name: 'Web', items: ['Next.js', 'React', 'Astro', 'TypeScript', 'Tailwind CSS', 'MUI', 'TanStack Query', 'Zustand'] },
  { code: 'MOB', name: 'Mobile', items: ['React Native', 'Expo', 'Expo Router', 'NativeWind', 'Reanimated'] },
  { code: 'DSK', name: 'Desktop', items: ['Electron', 'Vite'] },
  { code: 'API', name: 'Backend', items: ['Node.js', 'Express', 'Laravel', 'REST APIs', 'Socket.IO', 'Queues'] },
  { code: 'DAT', name: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'Drizzle', 'Firebase'] },
  { code: 'PAY', name: 'Auth & payments', items: ['Stripe', 'NextAuth', 'Better Auth', 'Clerk', 'Sanctum', 'Firebase Auth'] },
  { code: 'OPS', name: 'Infrastructure', items: ['Docker', 'Coolify', 'Nginx', 'Vercel', 'Postfix / Dovecot'] },
  { code: 'QA', name: 'Quality', items: ['Playwright', 'Vitest', 'ESLint', 'Git & GitHub', 'Figma'] },
];

export const history = [
  {
    rev: 'E',
    when: '2024 — now',
    title: 'Freelance product engineer',
    text: 'Remote. Client platforms across web, mobile and desktop, solo and in two-person teams: Crownvo, Litelancer, Qagoj, Kolapata and Menon Khan.',
  },
  {
    rev: 'D',
    when: '2026',
    title: 'Meta Full-Stack Engineer Specialization',
    text: 'Coursera, with the Meta Front-End Developer Professional Certificate.',
    links: [
      { label: 'Specialization', href: 'https://www.coursera.org/account/accomplishments/specialization/G5GBQRUZWRUL' },
      { label: 'Certificate', href: 'https://www.coursera.org/account/accomplishments/professional-cert/H7RTJ3ARQKMQ' },
    ],
  },
  {
    rev: 'C',
    when: '2025',
    title: 'Complete Web Development, with excellence',
    text: 'Programming Hero, Batch 11.',
    links: [{ label: 'Certificate', href: 'https://drive.google.com/file/d/1yxAbM1ofIeWqpKQL43UQhpBMCHMmYNzG/view?usp=sharing' }],
  },
  {
    rev: 'B',
    when: '2023 — 2024',
    title: 'Independent full-stack projects',
    text: 'MERN builds including Paynode, RepairRight and HobbyHub.',
  },
  {
    rev: 'A',
    when: '2021 — 2026',
    title: 'Bachelor’s in English (Honours)',
    text: 'Mohammadpur Kendriya College, National University.',
  },
];
