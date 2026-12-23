import { jsonLd } from "@/lib/security/jsonld";
import { FAQS, PAGE_URL, SEO, SITE, faqAnswerText } from '@/lib/practice-growth/practice-growth-content';

/** JSON-LD built from the same data the page renders, so markup and visible content never drift. */
export default function StructuredData() {
  const org = `${SITE.url}/#organization`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: SITE.legalName,
        alternateName: 'HBS',
        url: `${SITE.url}/`,
        logo: `${SITE.url}/logo.png`,
        email: SITE.email,
        address: { '@type': 'PostalAddress', streetAddress: SITE.address.street, addressLocality: SITE.address.city, addressRegion: SITE.address.region, postalCode: SITE.address.postal, addressCountry: SITE.address.country },
        contactPoint: [
          { '@type': 'ContactPoint', contactType: 'sales', telephone: '+1-607-292-2092', areaServed: 'US', availableLanguage: 'en' },
          { '@type': 'ContactPoint', contactType: 'customer support', telephone: '+1-607-260-1528', areaServed: 'US', availableLanguage: 'en' },
        ],
        sameAs: ['https://www.linkedin.com/company/hiredbillingsupport', 'https://www.facebook.com/hiredbillingsupport', 'https://www.instagram.com/hiredbillingsupport'],
      },
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: SEO.title,
        description: SEO.description,
        inLanguage: 'en-US',
        isPartOf: { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name },
        about: { '@id': `${PAGE_URL}#service` },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        publisher: { '@id': org },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Practice Growth', item: PAGE_URL },
        ],
      },
      {
        // Administrative/marketing service; deliberately NOT a MedicalOrganization or healthcare provider type.
        '@type': 'Service',
        '@id': `${PAGE_URL}#service`,
        name: 'HBS Practice Growth',
        serviceType: 'Healthcare referral marketing, patient acquisition and patient intake support',
        description: 'Administrative and marketing support for healthcare businesses: professional referral relationship development, patient intake and appointment scheduling, dedicated business development coordinators and optional patient advertising.',
        provider: { '@id': org },
        areaServed: { '@type': 'Country', name: 'United States' },
        audience: { '@type': 'BusinessAudience', audienceType: 'Home care agencies, home health agencies, NEMT companies, behavioral health practices, assisted living, hospice, therapy clinics, DME suppliers, mobile labs, dental specialists, medical practices and rehabilitation centers' },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Practice Growth services',
          itemListElement: ['Healthcare Referral Network Development', 'Patient Intake and Appointment Scheduling', 'Dedicated Healthcare Business Development Support', 'Patient Acquisition Advertising'].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: faqAnswerText(f) } })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: jsonLd(graph) }}
    />
  );
}
