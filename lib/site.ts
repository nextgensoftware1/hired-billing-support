// Site-wide settings used for SEO (canonical URLs, sitemap, structured data).
export const SITE_URL = 'https://hiredbillingsupport.com';
export const SITE_NAME = 'Hired Billing Support';

export const contact = {
  email: 'hello@hiredbillingsupport.com',
  support: '+1 607 260 1528',
  sales: '+1 607 292 2092',
  billing: '+1 607 327 6171',
  street: '30 Bridge Road',
  city: 'Nanuet',
  region: 'NY',
  postal: '10954',
  country: 'US',
};
export const address = `${contact.street}, ${contact.city}, ${contact.region} ${contact.postal}, ${contact.country}`;
export const tel = (n: string) => `tel:${n.replace(/\s/g, '')}`;

export const social = {
  linkedin: 'https://linkedin.com/company/hiredbillingsupport',
  facebook: 'https://www.facebook.com/hiredbillingsupport',
  instagram: 'https://www.instagram.com/hiredbillingsupport',
};

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

// Main menu (as requested): Dental, Medical, Growing Practices, Case Studies, Company
export const nav: NavItem[] = [
  { label: 'Dental', href: '/dental' },
  { label: 'Medical', href: '/medical' },
  { label: 'Growing Practices', href: '/#who' },
  { label: 'Case Studies', href: '/case-study' },
  {
    label: 'Company', href: '/about',
    children: [
      { label: 'About Us', href: '/about' },
      { label: 'Problems We Solve', href: '/#problems' },
      { label: 'Article 28 Facilities', href: '/article-28-facilities' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export const footerLinks: Record<string, { label: string; href: string }[]> = {
  Services: [
    { label: 'Revenue Cycle Management', href: '/solutions/rcm-management' },
    { label: 'AR Recovery', href: '/solutions/ar-management' },
    { label: 'Billing Service', href: '/solutions/medical-billing-rcm' },
    { label: 'Provider Credentialing', href: '/solutions/provider-credential' },
    { label: 'Payer Enrollment', href: '/solutions/payer-insurer-enrollment' },
    { label: 'Virtual Medical Assistants', href: '/solutions/virtual-healthcare-solutions' },
    { label: 'Front Desk Support', href: '/solutions/marketing-patient-engagement' },
  ],
  'Who We Serve': [
    { label: 'Dental Practices', href: '/dental' },
    { label: 'Medical Practices', href: '/medical' },
    { label: 'Growing Practices', href: '/#who' },
    { label: 'Start-Up Practices', href: '/who-we-serve/start-ups' },
    { label: 'FQHC', href: '/who-we-serve/fqhc' },
    { label: 'Enterprise', href: '/who-we-serve/enterprise-medical-operation' },
  ],
  Resources: [
    { label: 'Problems We Solve', href: '/#problems' },
    { label: 'Case Studies', href: '/case-study' },
    { label: 'Blog', href: '/blog' },
    { label: 'Pricing', href: '/pricing' },
  ],
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Compliance Reporting', href: '/solutions/compliance-reporting' },
  ],
};
