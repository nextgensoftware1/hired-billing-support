/** @type {import('next').NextConfig} */
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  trailingSlash: false,
  devIndicators: false,

  images: {
    unoptimized: true
  },

  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.hiredbillingsupport.com' }],
        destination: 'https://hiredbillingsupport.com/:path*',
        permanent: true,
      },
      { source: '/solutions/medical-billing-rcm', destination: '/medical/billing-rcm', permanent: true },
      { source: '/solutions/rcm-management', destination: '/medical/billing-rcm', permanent: true },
      { source: '/solutions/analytics-reporting', destination: '/medical/billing-rcm', permanent: true },
      { source: '/solutions/ar-management', destination: '/medical/ar-denial-management', permanent: true },
      { source: '/solutions/ar-denial-fixation', destination: '/medical/ar-denial-management', permanent: true },
      { source: '/solutions/old-aging-ar', destination: '/medical/ar-denial-management', permanent: true },
      { source: '/solutions/medical-coding', destination: '/medical/coding-audits', permanent: true },
      { source: '/solutions/medical-auditing', destination: '/medical/coding-audits', permanent: true },
      { source: '/solutions/quality-assurance', destination: '/medical/coding-audits', permanent: true },
      { source: '/solutions/provider-credential', destination: '/medical/credentialing', permanent: true },
      { source: '/solutions/payer-insurer-enrollment', destination: '/medical/credentialing', permanent: true },
      { source: '/solutions/compliance-reporting', destination: '/medical/mips', permanent: true },
      { source: '/solutions/virtual-healthcare-solutions', destination: '/medical/virtual-medical-assistants', permanent: true },
      { source: '/solutions/marketing-patient-engagement', destination: '/practice-growth', permanent: true },
      { source: '/solutions/operations-management', destination: '/medical/medical-groups', permanent: true },
      { source: '/solutions/practice-launch', destination: '/medical/new-practices', permanent: true },
      { source: '/solutions', destination: '/medical', permanent: true },
      { source: '/solutions/:path*', destination: '/medical', permanent: true },
      { source: '/who-we-serve/psychiatry', destination: '/medical/psychiatry', permanent: true },
      { source: '/who-we-serve/orthopedic', destination: '/medical/orthopedics', permanent: true },
      { source: '/who-we-serve/cardiology', destination: '/medical/cardiology', permanent: true },
      { source: '/who-we-serve/obgyn', destination: '/medical/ob-gyn', permanent: true },
      { source: '/who-we-serve/endocrinology', destination: '/medical/endocrinology', permanent: true },
      { source: '/who-we-serve/neurology', destination: '/medical/neurology', permanent: true },
      { source: '/who-we-serve/start-ups', destination: '/medical/new-practices', permanent: true },
      { source: '/who-we-serve/small-medical-practices', destination: '/medical/small-practices', permanent: true },
      { source: '/who-we-serve/medium-large-medical-practices', destination: '/medical/medical-groups', permanent: true },
      { source: '/who-we-serve/enterprise-medical-operation', destination: '/medical/medical-groups', permanent: true },
      { source: '/who-we-serve/fqhc', destination: '/medical/fqhc', permanent: true },
      { source: '/who-we-serve/mso', destination: '/medical/mso-and-billing-companies', permanent: true },
      { source: '/who-we-serve/member-centric-care', destination: '/medical/care-coordination', permanent: true },
      { source: '/who-we-serve/medical-order-transmission', destination: '/medical/labs-and-imaging', permanent: true },
      { source: '/who-we-serve/payers', destination: '/medical/payers', permanent: true },
      { source: '/who-we-serve/hbs-marketing', destination: '/practice-growth', permanent: true },
      { source: '/who-we-serve/developer-portal', destination: '/', permanent: true },
      { source: '/who-we-serve', destination: '/medical', permanent: true },
      { source: '/who-we-serve/:path*', destination: '/medical', permanent: true },
      { source: '/article-28-facilities', destination: '/medical/article-28-facilities', permanent: true },
      { source: '/enterprise', destination: '/medical/medical-groups', permanent: true },
      { source: '/find-service', destination: '/free-audit', permanent: true },
      { source: '/explore-partnership', destination: '/hire', permanent: true },
      { source: '/call', destination: '/request-a-call', permanent: true },
      { source: '/medical-billing-rcm', destination: '/medical/billing-rcm', permanent: true },
      { source: '/medical-billing&rcm', destination: '/medical/billing-rcm', permanent: true },
      { source: '/ar-management', destination: '/medical/ar-denial-management', permanent: true },
      { source: '/ar-denial-fixation', destination: '/medical/ar-denial-management', permanent: true },
      { source: '/old-aging-ar', destination: '/medical/ar-denial-management', permanent: true },
      { source: '/medical-coding', destination: '/medical/coding-audits', permanent: true },
      { source: '/medical-auditing', destination: '/medical/coding-audits', permanent: true },
      { source: '/compliance-reporting', destination: '/medical/mips', permanent: true },
      { source: '/quality-assurance', destination: '/medical/coding-audits', permanent: true },
      { source: '/provider-credential', destination: '/medical/credentialing', permanent: true },
      { source: '/payer-insurer-enrollment', destination: '/medical/credentialing', permanent: true },
      { source: '/operations-management', destination: '/medical/medical-groups', permanent: true },
      { source: '/marketing-patient-engagement', destination: '/practice-growth', permanent: true },
      { source: '/virtual-healthcare-solutions', destination: '/medical/virtual-medical-assistants', permanent: true },
      { source: '/analytics-reporting', destination: '/medical/billing-rcm', permanent: true },
      { source: '/small-medical-practices', destination: '/medical/small-practices', permanent: true },
      { source: '/medium-large-medical-practices', destination: '/medical/medical-groups', permanent: true },
      { source: '/member-centric-care', destination: '/medical/care-coordination', permanent: true },
      { source: '/enterprise-medical-operation', destination: '/medical/medical-groups', permanent: true },
      { source: '/fqhc', destination: '/medical/fqhc', permanent: true },
      { source: '/psychiatry', destination: '/medical/psychiatry', permanent: true },
      { source: '/orthopedic', destination: '/medical/orthopedics', permanent: true },
      { source: '/cardiology', destination: '/medical/cardiology', permanent: true },
      { source: '/obgyn', destination: '/medical/ob-gyn', permanent: true },
      { source: '/endocrinology', destination: '/medical/endocrinology', permanent: true },
      { source: '/neurology', destination: '/medical/neurology', permanent: true },
      { source: '/medical-order-transmission', destination: '/medical/labs-and-imaging', permanent: true },
      { source: '/provider-portal', destination: '/', permanent: true },
      { source: '/payers', destination: '/medical/payers', permanent: true },
      { source: '/practice-launch', destination: '/medical/new-practices', permanent: true },
      { source: '/start-ups', destination: '/medical/new-practices', permanent: true },
      { source: '/hbs-marketing', destination: '/practice-growth', permanent: true },
      { source: '/cost-roi', destination: '/cost-roi-calculator', permanent: true },
      { source: '/CostROIcalculator', destination: '/cost-roi-calculator', permanent: true },
      { source: '/blog/revenue-cycle-management', destination: '/blog/revenue-cycle-management-services', permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'index, follow',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/(api|_next|private|tmp)/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ];
  },

   turbopack: {},
  // eslint: {
  //   ignoreDuringBuilds: true,
  // },

  webpack: (config) => {
    config.resolve.alias['@'] = path.resolve(__dirname);
    return config;
  },

  experimental: {
    cpus: 1,
    workerThreads: false,
  }
};

export default nextConfig;