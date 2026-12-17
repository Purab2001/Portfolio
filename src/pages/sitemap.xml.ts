import type { APIRoute } from 'astro';
import { site, work } from '../data/site';

// The homepage plus one page per case study. lastmod is the build date, since
// every deploy rebuilds every page from the same data.
const pages = [
  { path: '/', priority: '1.0' },
  ...work.map((w) => ({ path: `/work/${w.id}`, priority: '0.8' })),
];
const lastmod = new Date().toISOString().slice(0, 10);

const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((p) => `  <url><loc>${site.url}${p.path === '/' ? '/' : p.path}</loc><lastmod>${lastmod}</lastmod><priority>${p.priority}</priority></url>`)
  .join('\n')}
</urlset>
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
