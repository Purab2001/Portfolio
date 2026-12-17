import img from '../../assets/work/litelancer.png';
import type { CaseStudy } from './types';

export const litelancer: CaseStudy = {
  id: 'litelancer',
  sheet: '02.2',
  name: 'Litelancer',
  kind: 'Freelance marketplace with a desktop time tracker',
  url: 'https://litelancer.com/',
  img,
  imgAlt: 'Litelancer home page: "Find the talent to move your project forward" with a project search box',
  role: 'Design, frontend and backend',
  team: 'Solo',
  year: '2026',
  summary:
    'Clients post projects, run contests and hire freelancers on fixed-price or hourly contracts. Freelancers log their hours in a desktop app, and staff handle trust and safety from a console of their own.',
  system: {
    apps: [
      { name: 'Marketplace site', tech: 'React · MUI' },
      { name: 'Freelancer & client dashboard', tech: 'React · MUI' },
      { name: 'Admin & staff console', tech: 'React · MUI' },
      { name: 'Desktop time tracker', tech: 'Electron' },
      { name: 'Mobile app', tech: 'Expo', pending: true },
    ],
    services: [
      { name: 'Marketplace API', tech: 'Node.js · Express' },
      { name: 'Realtime chat', tech: 'Socket.IO' },
    ],
    data: [
      { name: 'MongoDB', tech: 'Mongoose' },
      { name: 'Firebase Auth', tech: 'identity' },
      { name: 'Docker · Coolify', tech: 'deployment' },
    ],
  },
  notes: [
    'One Express API serves every surface: profiles, proposals, contracts, hourly billing, contests, payments and chat.',
    'Electron desktop app for hourly contracts: a live tracker, manual time, a work diary and weekly billing checked by the server.',
    'Staff console for KYC, disputes, fraud, moderation and audit logs.',
  ],
  stack: ['React', 'MUI', 'Electron', 'Expo', 'Node.js', 'Express', 'Socket.IO', 'MongoDB', 'Firebase Auth', 'Docker'],

  description:
    'Case study: Litelancer, a freelance marketplace with hourly contracts, contests, an Electron time tracker and a trust-and-safety console. Built solo.',
  platforms: 'Web · Windows / macOS · iOS · Android',
  status: 'Live on the web; desktop and mobile apps in development',
  tldr: [
    'A freelance marketplace: projects, proposals, contests, fixed-price and hourly contracts, payments and chat.',
    'Five surfaces on one API: the public site, two dashboards, a staff console and a desktop time tracker.',
    'Designed and built solo.',
  ],
  brief: [
    'Clients need to find and pay freelancers with confidence; freelancers need hourly work to be tracked fairly; and the platform needs to catch fraud and settle disputes.',
    'Litelancer covers the whole loop: posting work, proposals and contests, contracts with milestones or hourly billing, payments, chat, and a staff console for trust and safety.',
  ],
  owned: [
    'Product and interface design',
    'The public marketplace, the freelancer and client dashboard, and the staff console',
    'The Express API, realtime chat and data model',
    'The Electron desktop tracker and the Expo mobile app',
  ],
  decisions: [
    {
      title: 'One API for every surface',
      context: 'Five clients (site, dashboard, staff console, desktop and mobile) all work with the same contracts, hours and payments.',
      decision: 'A single Express API owns every rule: proposals, contracts, hourly statements, contests, payments, trust and moderation.',
      why: 'Billing rules live in one place, so the desktop tracker and the web dashboard can never disagree about what a freelancer is owed.',
    },
    {
      title: 'A desktop app for hourly work',
      context: 'Hourly contracts only work if clients trust the hours logged.',
      decision: 'Built an Electron tracker with a live timer, manual time entries, a work diary and weekly statements that the server validates.',
      why: 'Tracking where the work happens is more reliable than asking freelancers to fill in timesheets later.',
    },
    {
      title: 'Trust and safety as its own console',
      context: 'KYC checks, disputes, fraud and moderation are sensitive and need an audit trail.',
      decision: 'A separate staff app with its own permissions and audit logs, instead of admin pages inside the user dashboard.',
      why: 'Staff tools stay out of the user-facing code, and every sensitive action is recorded.',
    },
  ],
  systemNote:
    'Every client calls the same Express API; chat runs over Socket.IO beside it. Firebase handles sign-in, while MongoDB stores profiles, contracts, hours and payments. Each app ships as its own container on Coolify.',
  stackGroups: [
    { label: 'Frontend', items: ['React 18', 'MUI 5', 'Socket.IO client'] },
    { label: 'Desktop', items: ['Electron', 'React', 'Vite'] },
    { label: 'Mobile', items: ['Expo', 'React Native', 'Expo Router'] },
    { label: 'Backend', items: ['Node.js', 'Express', 'Socket.IO'] },
    { label: 'Data & infra', items: ['MongoDB', 'Mongoose', 'Firebase Auth', 'Docker', 'Coolify'] },
  ],
  outcome: [
    'The marketplace, dashboards and staff console are live at litelancer.com.',
    'The desktop tracker and mobile app are built on mock data and waiting to be connected to the API.',
  ],
  captions: {
    'web-01-freelancer-dashboard': 'Freelancer dashboard',
    'web-02-contract-hourly': 'Hourly contract with work diary',
    'web-03-client-dashboard': 'Client dashboard',
    'web-04-proposals': 'Proposals on a project',
    'web-05-chat': 'Realtime chat',
    'admin-01-kyc-or-disputes-queue': 'Staff console: trust and safety queue',
    'desktop-01-tracker': 'Desktop app: live time tracker',
    'desktop-02-work-diary': 'Work diary',
    'desktop-03-weekly-statement': 'Weekly statement',
    'mobile-01-freelancer-home': 'Mobile app: freelancer home',
    'mobile-02-contract-workroom': 'Contract workroom',
    'mobile-03-chat': 'Chat',
    'mobile-04-earnings': 'Earnings',
    'mobile-05-client-home': 'Client home',
  },
};
