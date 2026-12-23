import type { NextConfig } from "next";
import { apiHeaders, securityHeaders } from "./lib/security/headers";

/**
 * Permanent (301) redirects from old Solutions pages to the new Medical and
 * Practice Growth pages. A 301 passes the old page's Google ranking to the new one.
 *
 * Every Solutions and Who We Serve page now has a home under /medical (or
 * /practice-growth). After launch, remove the old pages and their menu links.
 * Removed pages with no direct replacement go to the closest action page.
 */
const redirects: { source: string; destination: string }[] = [
  // Billing & RCM: three overlapping pages become one
  { source: "/solutions/medical-billing-rcm", destination: "/medical/billing-rcm" },
  { source: "/solutions/rcm-management", destination: "/medical/billing-rcm" },
  { source: "/solutions/analytics-reporting", destination: "/medical/billing-rcm" },
  // AR and denials: three pages become one
  { source: "/solutions/ar-management", destination: "/medical/ar-denial-management" },
  { source: "/solutions/ar-denial-fixation", destination: "/medical/ar-denial-management" },
  { source: "/solutions/old-aging-ar", destination: "/medical/ar-denial-management" },
  // Coding: coding, auditing and coding QA become one
  { source: "/solutions/medical-coding", destination: "/medical/coding-audits" },
  { source: "/solutions/medical-auditing", destination: "/medical/coding-audits" },
  { source: "/solutions/quality-assurance", destination: "/medical/coding-audits" },
  // Credentialing and enrollment become one
  { source: "/solutions/provider-credential", destination: "/medical/credentialing" },
  { source: "/solutions/payer-insurer-enrollment", destination: "/medical/credentialing" },
  // Compliance reporting → MIPS & quality reporting
  { source: "/solutions/compliance-reporting", destination: "/medical/mips" },
  // Virtual healthcare → virtual medical assistants
  { source: "/solutions/virtual-healthcare-solutions", destination: "/medical/virtual-medical-assistants" },
  // Marketing & patient engagement → Practice Growth
  { source: "/solutions/marketing-patient-engagement", destination: "/practice-growth" },
  // Operations management and enterprise → medical groups
  { source: "/solutions/operations-management", destination: "/medical/medical-groups" },
  { source: "/enterprise", destination: "/medical/medical-groups" },
  // Practice launch → new practices
  { source: "/solutions/practice-launch", destination: "/medical/new-practices" },

  // ---- Old section landing pages ----
  { source: "/solutions", destination: "/medical" },
  { source: "/who-we-serve", destination: "/medical" },

  // ---- Who We Serve: specialties ----
  { source: "/who-we-serve/psychiatry", destination: "/medical/psychiatry" },
  { source: "/who-we-serve/orthopedic", destination: "/medical/orthopedics" },
  { source: "/who-we-serve/cardiology", destination: "/medical/cardiology" },
  { source: "/who-we-serve/obgyn", destination: "/medical/ob-gyn" },
  { source: "/who-we-serve/endocrinology", destination: "/medical/endocrinology" },
  { source: "/who-we-serve/neurology", destination: "/medical/neurology" },
  // ---- Who We Serve: practice types ----
  { source: "/who-we-serve/start-ups", destination: "/medical/new-practices" },
  { source: "/who-we-serve/small-medical-practices", destination: "/medical/small-practices" },
  { source: "/who-we-serve/medium-large-medical-practices", destination: "/medical/medical-groups" },
  { source: "/who-we-serve/enterprise-medical-operation", destination: "/medical/medical-groups" },
  { source: "/who-we-serve/fqhc", destination: "/medical/fqhc" },
  { source: "/article-28-facilities", destination: "/medical/article-28-facilities" },
  // ---- Who We Serve: organizations ----
  { source: "/who-we-serve/mso", destination: "/medical/mso-and-billing-companies" },
  { source: "/who-we-serve/member-centric-care", destination: "/medical/care-coordination" },
  { source: "/who-we-serve/medical-order-transmission", destination: "/medical/labs-and-imaging" },
  { source: "/who-we-serve/payers", destination: "/medical/payers" },
  { source: "/who-we-serve/hbs-marketing", destination: "/practice-growth" },

  // ---- Removed pages ----
  { source: "/find-service", destination: "/free-audit" },
  { source: "/explore-partnership", destination: "/hire" },
  { source: "/who-we-serve/developer-portal", destination: "/" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders() },
      { source: "/api/:path*", headers: apiHeaders },
    ];
  },
  // One URL per page: no trailing slash
  trailingSlash: false,
  async redirects() {
    return redirects.map((r) => ({ ...r, statusCode: 301 as const }));
  },
};

export default nextConfig;
