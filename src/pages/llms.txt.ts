import type { APIRoute } from 'astro';
import { site, contact, work, builds, services, capabilities, faq } from '../data/site';

// A plain-text summary for AI assistants and answer engines (llmstxt.org),
// built from the same content as the page. /llms-full.txt has every case study in full.
const body = `# ${site.name}

> ${site.name} (${site.short}) is a ${site.role.toLowerCase()} based in ${site.location}. ${site.lead} ${site.availability}

Full text of every case study: ${site.url}/llms-full.txt

## Client work

${work
  .map((w) => `- [${w.name}](${site.url}/work/${w.id}): ${w.kind}. ${w.summary} Role: ${w.role}. Team: ${w.team}. Status: ${w.status}. Stack: ${w.stack.join(', ')}. Live: ${w.url}`)
  .join('\n')}

## Other builds

${builds.map((b) => `- ${b.live ? `[${b.name}](${b.live})` : b.name}: ${b.kind} (${b.stack})${b.note ? `. ${b.note}.` : '.'}`).join('\n')}

## Services

${services.map((s) => `- ${s.name}: ${s.text}`).join('\n')}

## Skills

${capabilities.map((c) => `- ${c.name}: ${c.items.join(', ')}`).join('\n')}

## FAQ

${faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Contact

- Email: ${contact.email}
- WhatsApp: ${contact.whatsappLabel}
- GitHub: ${contact.github}
- LinkedIn: ${contact.linkedin}
- X: ${contact.x}
- Website: ${site.url}/
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
