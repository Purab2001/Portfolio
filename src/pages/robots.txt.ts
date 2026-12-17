import type { APIRoute } from 'astro';
import { site } from '../data/site';

// Every crawler is allowed, including AI search and training crawlers. To keep
// search visibility but opt out of model training, add a group such as:
//   User-agent: GPTBot
//   Disallow: /
const body = `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
