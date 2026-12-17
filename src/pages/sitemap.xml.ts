import type { APIRoute } from 'astro';
import { site, work } from '../data/site';

// The homepage plus one page per case study.
const pages = ['/', ...work.map((w) => `/work/${w.id}`)];

const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${site.url}${p}</loc></url>`).join('\n')}
</urlset>
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
