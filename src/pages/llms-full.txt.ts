import type { APIRoute } from 'astro';
import { site, contact, work } from '../data/site';

// Every case study in full, as plain Markdown, for AI assistants that want the
// whole story rather than the summary in /llms.txt. Built from src/data/work/.
const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');

const body = `# ${site.name}: case studies

> ${site.name} (${site.short}) is a ${site.role.toLowerCase()} based in ${site.location}. ${site.lead} ${site.availability} Website: ${site.url}/ · Email: ${contact.email}

${work
  .map(
    (w) => `## ${w.name}: ${w.kind}

- Case study: ${site.url}/work/${w.id}
- Live: ${w.url}
- Role: ${w.role}
- Team: ${w.team}
- Year: ${w.year}
- Platforms: ${w.platforms}
- Status: ${w.status}

### In short

${list(w.tldr)}

### The brief

${w.brief.join('\n\n')}

### What ${site.short} owned

${list(w.owned)}
${w.notOwned?.length ? `\n### What others owned\n\n${list(w.notOwned)}\n` : ''}
### Key decisions

${w.decisions.map((d) => `#### ${d.title}\n\n- Context: ${d.context}\n- Decision: ${d.decision}\n- Why: ${d.why}`).join('\n\n')}

### System

${w.systemNote}

${(['apps', 'services', 'data'] as const)
  .map((k) => `- ${k === 'apps' ? 'Apps' : k === 'services' ? 'Services' : 'Data & infra'}: ${w.system[k].map((b) => `${b.name} (${b.tech}${b.pending ? ', in development' : ''})`).join('; ')}`)
  .join('\n')}

### Stack

${w.stackGroups.map((g) => `- ${g.label}: ${g.items.join(', ')}`).join('\n')}

### Outcome

${list(w.outcome)}
`,
  )
  .join('\n')}`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
