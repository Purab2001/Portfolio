import type { APIRoute } from 'astro';
import { site, contact, work, builds, services, capabilities } from '../data/site';

// A plain-text summary for AI assistants and answer engines (llmstxt.org),
// built from the same content as the page.
const body = `# ${site.name}

> ${site.role} based in ${site.location}. ${site.lead} ${site.availability}

## Client work

${work
  .map((w) => `- [${w.name}](${w.url}): ${w.kind}. ${w.summary} Role: ${w.role}. Team: ${w.team}. Stack: ${w.stack.join(', ')}. Case study: ${site.url}/work/${w.id}`)
  .join('\n')}

## Other builds

${builds.map((b) => `- ${b.live ? `[${b.name}](${b.live})` : b.name}: ${b.kind} (${b.stack})${b.note ? `. ${b.note}.` : '.'}`).join('\n')}

## Services

${services.map((s) => `- ${s.name}: ${s.text}`).join('\n')}

## Skills

${capabilities.map((c) => `- ${c.name}: ${c.items.join(', ')}`).join('\n')}

## Contact

- Email: ${contact.email}
- WhatsApp: ${contact.whatsappLabel}
- GitHub: ${contact.github}
- LinkedIn: ${contact.linkedin}
- Website: ${site.url}/
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
