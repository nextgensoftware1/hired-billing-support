import { SITE_NAME, SITE_URL, contact, social } from '@/lib/site';

/** Renders schema.org structured data for Google. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  email: contact.email,
  telephone: contact.support,
  description: 'Remote medical and dental billing, revenue cycle management, credentialing, prior authorization and front office support for healthcare practices.',
  address: {
    '@type': 'PostalAddress', streetAddress: contact.street, addressLocality: contact.city,
    addressRegion: contact.region, postalCode: contact.postal, addressCountry: contact.country,
  },
  areaServed: { '@type': 'Country', name: 'United States' },
  sameAs: Object.values(social),
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'customer support', telephone: contact.support, email: contact.email },
    { '@type': 'ContactPoint', contactType: 'sales', telephone: contact.sales },
    { '@type': 'ContactPoint', contactType: 'billing support', telephone: contact.billing },
  ],
};

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export type Crumb = { name: string; path: string };
export const breadcrumbLd = (crumbs: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${SITE_URL}${c.path}` })),
});

/** Visible breadcrumb trail plus its structured data. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="crumbs">
        <ol>
          {crumbs.map((c, i) => (
            <li key={c.path}>
              {i < crumbs.length - 1 ? <a href={c.path}>{c.name}</a> : <span aria-current="page">{c.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(crumbs)} />
    </>
  );
}
