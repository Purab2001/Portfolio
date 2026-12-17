import img from '../../assets/work/qagoj.png';
import type { CaseStudy } from './types';

export const qagoj: CaseStudy = {
  id: 'qagoj',
  sheet: '02.3',
  name: 'Qagoj',
  kind: 'Business documents platform for companies and their teams',
  url: 'https://qagoj.com/',
  img,
  imgAlt: 'Qagoj home page: "Professional documents, made simple" beside a list of invoices, agreements, receipts and letters',
  role: 'Designed and built the mobile app',
  team: 'Team project',
  year: '2026',
  summary:
    'Companies create branded invoices, quotations, agreements, receipts and business letters, then send them to clients as PDFs. Employers and employees also get an iOS and Android app.',
  system: {
    apps: [
      { name: 'Website & dashboard', tech: 'Next.js · MUI' },
      { name: 'iOS & Android app', tech: 'Expo', pending: true },
    ],
    services: [{ name: 'API', tech: 'Express · Drizzle' }],
    data: [
      { name: 'PostgreSQL', tech: 'encrypted fields' },
      { name: 'Stripe', tech: 'billing' },
    ],
  },
  notes: [
    'Designed and built the whole iOS and Android app for employers and employees, on the same API as the website.',
    'Screens appear according to each user’s permissions, never by role name.',
    'Company admin, billing and settings stay on the website; the app covers everyday work.',
  ],
  stack: ['Expo', 'React Native', 'Expo Router', 'TanStack Query', 'Next.js', 'Express', 'Drizzle', 'PostgreSQL', 'Stripe'],

  description:
    'Case study: the Qagoj mobile app, an iOS and Android app for a business documents platform. Designed and built end to end with Expo and React Native.',
  platforms: 'iOS · Android (web platform by the team)',
  status: 'Website live; mobile app in development',
  tldr: [
    'Qagoj lets companies create branded invoices, quotations, agreements, receipts and letters as PDFs.',
    'I designed and built the whole iOS and Android app; the team built the website and API.',
    'The app shows each screen by permission, not by role, so it fits any company structure.',
  ],
  brief: [
    'Qagoj’s website handles company setup, documents and billing. Employers and employees also needed a phone app for everyday work: checking documents, attendance and notifications on the move.',
    'The app had to use the same API as the website, respect each company’s permissions, and keep heavy admin tasks on the web.',
  ],
  owned: ['Design of every mobile screen', 'The full Expo and React Native app: navigation, data, auth and PDF viewing'],
  notOwned: ['The website and the API, built by the rest of the team'],
  decisions: [
    {
      title: 'Permissions, not roles',
      context: 'Companies set up roles differently, so “manager” in one company means something else in another.',
      decision: 'Every screen and action is shown or hidden by a permission check (can()), never by role name.',
      why: 'The app works for any company structure without special cases, and matches what the API enforces.',
    },
    {
      title: 'Keep admin on the web',
      context: 'Company admin, payroll runs, billing and settings are complex and done rarely.',
      decision: 'The app focuses on everyday tasks and leaves those screens on the website.',
      why: 'A smaller app is faster to build, easier to use on a phone, and has less to keep in sync.',
    },
    {
      title: 'Server state with TanStack Query',
      context: 'Phones lose connection and switch between companies.',
      decision: 'All API data goes through TanStack Query, with a session state that knows about offline, signed-out and blocked users (2FA, pending company, suspended membership).',
      why: 'Screens show cached data instantly, refetch in the background, and explain clearly why a user can’t get in.',
    },
  ],
  systemNote:
    'The mobile app and the website share one Express API at api.qagoj.com. The session token is kept in the phone’s secure storage; PostgreSQL stores documents with encrypted fields, and Stripe handles billing.',
  stackGroups: [
    { label: 'Mobile', items: ['Expo SDK 58', 'React Native', 'Expo Router', 'TanStack Query', 'NativeWind', 'SecureStore'] },
    { label: 'Web (team)', items: ['Next.js', 'MUI'] },
    { label: 'Backend (team)', items: ['Express', 'Drizzle', 'PostgreSQL', 'Stripe'] },
  ],
  outcome: ['The Qagoj website is live at qagoj.com.', 'The mobile app is built and waiting for release to the App Store and Google Play.'],
  captions: {
    'web-01-dashboard': 'Company dashboard',
    'web-02-invoice-editor': 'Invoice editor',
    'web-03-pdf-preview': 'PDF preview',
    'web-04-documents-list': 'Documents',
    'mobile-01-sign-in': 'Mobile app: sign in',
    'mobile-02-documents': 'Documents',
    'mobile-03-pdf': 'Viewing a PDF',
    'mobile-04-attendance': 'Attendance',
    'mobile-05-profile': 'Profile',
  },
};
