import { jsonLd } from "@/lib/security/jsonld";
import { SITE_URL, company } from '@/lib/site';

/** Renders schema.org structured data for Google. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(data) }} />;
}

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: company.name,
  url: SITE_URL,
  email: company.email,
  telephone: company.salesPhone,
  description: 'Remote medical and dental billing, revenue cycle management, credentialing, prior authorization and front office support for healthcare practices.',
  address: {
    '@type': 'PostalAddress', streetAddress: company.address.street, addressLocality: company.address.city,
    addressRegion: company.address.region, postalCode: company.address.postal, addressCountry: company.address.country,
  },
  areaServed: { '@type': 'Country', name: 'United States' },
  
  contactPoint: [
    { '@type': 'ContactPoint', contactType: 'sales and customer support', telephone: company.salesPhone, email: company.email },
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
