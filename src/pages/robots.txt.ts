import type { APIRoute } from 'astro';
import { site } from '../data/site';

// Every crawler is allowed. AI search and assistant crawlers are also named
// explicitly so it is unambiguous that they may read and cite the site.
// To keep search visibility but opt out of model training, change the
// GPTBot, ClaudeBot, Google-Extended and Applebot-Extended groups to Disallow.
const aiBots = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
];

const body = `User-agent: *
Allow: /

${aiBots.map((b) => `User-agent: ${b}\nAllow: /`).join('\n\n')}

Sitemap: ${site.url}/sitemap.xml
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
