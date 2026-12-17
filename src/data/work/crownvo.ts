import img from '../../assets/work/crownvo.png';
import type { CaseStudy } from './types';

export const crownvo: CaseStudy = {
  id: 'crownvo',
  sheet: '02.1',
  name: 'Crownvo',
  kind: 'CRM and marketing platform for businesses and agencies',
  url: 'https://crownvo.com/',
  img,
  imgAlt: 'Crownvo home page: "Turn every lead into a customer", above a preview of the workspace dashboard',
  role: 'Product design and frontend architecture, plus some backend',
  team: '2-person team',
  year: '2026',
  summary:
    'One workspace for contacts, conversations, pipelines, campaigns, automations, payments and AI agents. Each audience (customers, agencies and platform staff) gets its own app, on shared APIs and a self-hosted mail stack.',
  system: {
    apps: [
      { name: 'Marketing site', tech: 'Next.js' },
      { name: 'Customer workspace', tech: 'Next.js' },
      { name: 'Agency console', tech: 'Next.js' },
      { name: 'Admin · billing · support · docs', tech: 'Next.js' },
      { name: 'Mobile apps', tech: 'Expo', pending: true },
    ],
    services: [
      { name: 'Core API', tech: 'Laravel · Sanctum' },
      { name: 'Automation runtime', tech: 'Laravel · queues' },
      { name: 'AI service', tech: 'Laravel' },
      { name: 'Mail API', tech: 'Node.js' },
    ],
    data: [
      { name: 'PostgreSQL · Redis', tech: 'platform data' },
      { name: 'MongoDB', tech: 'mailboxes' },
      { name: 'Mail server', tech: 'Postfix · Dovecot · DKIM' },
      { name: 'Docker · Coolify', tech: 'deployment' },
    ],
  },
  notes: [
    'Architected the frontend as separately deployed Next.js apps, one per audience, sharing one design language.',
    'Kept API tokens on the server: each app proxies the Laravel API, so browsers only ever hold HttpOnly cookies.',
    'Multi-tenant workspaces at /w/[slug], with sign-in routing based on each user’s memberships.',
    'Designed the product’s interface across every app, and worked on parts of the Laravel API.',
  ],
  stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind 4', 'Laravel', 'PostgreSQL', 'Redis', 'MongoDB', 'Expo', 'Docker', 'Playwright'],

  description:
    'Case study: Crownvo, a multi-tenant CRM and marketing platform. Product design and frontend architecture for separate Next.js apps on a Laravel API.',
  platforms: 'Web · iOS · Android',
  status: 'Live on the web; mobile apps in development',
  tldr: [
    'A CRM and marketing platform with separate apps for customers, agencies and platform staff.',
    'I designed the product and architected its frontend: about ten Next.js apps that deploy on their own.',
    'Built by two people, on a Laravel API with its own mail server.',
  ],
  brief: [
    'Businesses and agencies juggle separate tools for contacts, email campaigns, chat, pipelines and automations. Crownvo puts them in one workspace, with AI help built in.',
    'It serves three audiences with different needs: customers running their own workspace, agencies managing many client workspaces and reselling the platform, and the platform team running billing, support and operations.',
  ],
  owned: [
    'Product and interface design across every app',
    'Frontend architecture: splitting the product into separately deployed Next.js apps',
    'The customer workspace, agency console and admin frontends',
    'Parts of the Laravel API',
  ],
  notOwned: ['Most of the backend and the mail server, led by a senior engineer'],
  decisions: [
    {
      title: 'One app per audience',
      context: 'Customers, agencies and platform staff share data but need very different screens, permissions and release pace.',
      decision: 'Split the frontend into separately deployed Next.js apps (marketing, customer workspace, agency console, admin, billing, support, docs) that share one design language.',
      why: 'Each app ships and scales on its own, a bug in the admin can’t break customers’ workspaces, and each codebase stays small enough to reason about.',
    },
    {
      title: 'Tokens never reach the browser',
      context: 'The Laravel API issues bearer tokens, and every app needs to call it.',
      decision: 'Each Next.js app proxies the API through its own server routes and gives browsers only HttpOnly cookies.',
      why: 'A cross-site scripting bug can’t steal an API token, and the API address stays private.',
    },
    {
      title: 'Workspaces in the URL',
      context: 'One person can belong to several workspaces, as a customer, an agency operator or both.',
      decision: 'Every workspace lives at /w/[slug], and sign-in routes each user to their main destination based on their memberships.',
      why: 'Links are shareable and unambiguous, and switching workspace is just navigation.',
    },
    {
      title: 'A mock mode for the whole UI',
      context: 'The frontend and the API were built in parallel.',
      decision: 'Every app can run on local fixtures, switched by one environment variable.',
      why: 'Screens could be designed, reviewed and tested before their endpoints existed.',
    },
  ],
  systemNote:
    'Apps talk only to the APIs, never to the databases. The core API owns identity, tenants, billing and contacts; automations and AI run as separate services so slow jobs never block the app. Mail is handled by a self-hosted Postfix and Dovecot server that hands incoming messages to the platform.',
  stackGroups: [
    { label: 'Frontend', items: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Radix UI'] },
    { label: 'Mobile', items: ['Expo', 'React Native', 'Expo Router', 'NativeWind'] },
    { label: 'Backend', items: ['Laravel', 'Sanctum', 'Queues', 'Node.js'] },
    { label: 'Data & infra', items: ['PostgreSQL', 'Redis', 'MongoDB', 'Postfix · Dovecot', 'Docker', 'Coolify'] },
    { label: 'Quality', items: ['Playwright', 'ESLint', 'TypeScript strict'] },
  ],
  outcome: [
    'The web platform is live at crownvo.com, with customer, agency and admin apps.',
    'The Crownvo and CrownvMail mobile apps are designed and in development.',
  ],
  captions: {
    'web-01-workspace-dashboard': 'Customer workspace: overview dashboard',
    'web-02-contacts': 'Contacts and CRM',
    'web-03-campaigns': 'Email campaigns',
    'web-04-agency-overview': 'Agency console: client workspaces',
    'web-05-platform-admin': 'Platform admin overview',
    'mobile-01-home': 'Crownvo app: home',
    'mobile-02-chats': 'Conversations',
    'mobile-03-chat': 'A conversation',
    'mobile-04-campaigns': 'Campaigns',
    'mobile-05-contacts': 'Contacts',
    'mobile-06-mail-inbox': 'CrownvMail app: inbox',
    'mobile-07-mail-message': 'Reading a message',
    'mobile-08-mail-compose': 'Compose',
    'mobile-09-mail-settings': 'Mail settings',
  },
};
