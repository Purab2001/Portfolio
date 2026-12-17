// Structured data (schema.org JSON-LD), generated from the same content the
// page shows. Nothing here is invented.
import { site, contact, work, capabilities, faq } from './site';
import type { CaseStudy } from './work/types';

export function buildSchema(extra?: object) {
  const root = site.url;
  const id = (hash: string) => `${root}/#${hash}`;
  const ogImage = `${root}/og.jpg`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': id('website'),
        url: `${root}/`,
        name: site.name,
        description: site.description,
        inLanguage: 'en',
        publisher: { '@id': id('person') },
      },
      {
        '@type': 'ProfilePage',
        '@id': id('webpage'),
        url: `${root}/`,
        name: site.title,
        description: site.description,
        inLanguage: 'en',
        isPartOf: { '@id': id('website') },
        about: { '@id': id('person') },
        mainEntity: { '@id': id('person') },
        primaryImageOfPage: { '@type': 'ImageObject', url: ogImage, width: 1200, height: 630, caption: site.ogImageAlt },
      },
      {
        '@type': 'Person',
        '@id': id('person'),
        name: site.name,
        alternateName: [site.short, 'ASP', 'Purab'],
        givenName: 'Abir Shahadat',
        familyName: 'Purab',
        url: `${root}/`,
        image: ogImage,
        jobTitle: site.role,
        description: `${site.lead} ${site.availability}`,
        email: `mailto:${contact.email}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'National University, Bangladesh' },
        knowsAbout: ['Product engineering', 'Full-stack web development', 'Mobile app development', 'Desktop app development', 'UI design', ...capabilities.flatMap((c) => c.items)],
        knowsLanguage: ['en', 'bn'],
        hasOccupation: { '@type': 'Occupation', name: site.role, occupationLocation: { '@type': 'Country', name: 'Bangladesh' } },
        hasCredential: [
          { '@type': 'EducationalOccupationalCredential', name: 'Meta Full-Stack Engineer Specialization', credentialCategory: 'certificate', recognizedBy: { '@type': 'Organization', name: 'Meta' }, url: 'https://www.coursera.org/account/accomplishments/specialization/G5GBQRUZWRUL' },
          { '@type': 'EducationalOccupationalCredential', name: 'Meta Front-End Developer Professional Certificate', credentialCategory: 'certificate', recognizedBy: { '@type': 'Organization', name: 'Meta' }, url: 'https://www.coursera.org/account/accomplishments/professional-cert/H7RTJ3ARQKMQ' },
          { '@type': 'EducationalOccupationalCredential', name: 'Complete Web Development', credentialCategory: 'certificate', recognizedBy: { '@type': 'Organization', name: 'Programming Hero' } },
        ],
        sameAs: [contact.github, contact.linkedin, contact.x],
      },
      {
        '@type': 'ItemList',
        '@id': id('work'),
        name: 'Client work',
        itemListElement: work.map((w, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'WebApplication',
            name: w.name,
            description: `${w.kind}. ${w.summary}`,
            url: w.url,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            creator: { '@id': id('person') },
          },
        })),
      },
      ...(Array.isArray(extra) ? extra : extra ? [extra] : []),
    ],
  };
}

// FAQPage for the homepage: the same questions and answers the page shows.
export function buildFaqSchema() {
  return {
    '@type': 'FAQPage',
    '@id': `${site.url}/#faq`,
    isPartOf: { '@id': `${site.url}/#website` },
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

// Extra nodes for a case-study page: the article and its breadcrumb trail.
export function buildCaseSchema(w: CaseStudy) {
  const root = site.url;
  const url = `${root}/work/${w.id}`;
  return [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      url,
      headline: `${w.name}: ${w.kind}`,
      description: w.description,
      image: `${root}/og/${w.id}.jpg`,
      inLanguage: 'en',
      author: { '@id': `${root}/#person` },
      publisher: { '@id': `${root}/#person` },
      isPartOf: { '@id': `${root}/#website` },
      about: { '@type': 'WebApplication', name: w.name, url: w.url, applicationCategory: 'BusinessApplication' },
      keywords: w.stack.join(', '),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${root}/` },
        { '@type': 'ListItem', position: 2, name: 'Work', item: `${root}/#work` },
        { '@type': 'ListItem', position: 3, name: w.name, item: url },
      ],
    },
  ];
}
