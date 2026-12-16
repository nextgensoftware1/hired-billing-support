
import {
  SITE_URL as BASE_URL,
  company,
  cta as baseCta,
  dentalServices,
  practiceLinks,
  mainNav,
} from "./dental/site";

import {
  medicalRoles,
  medicalSpecialties,
  medicalPracticeTypes,
  medicalOrganizations,
} from "./medical/navigation";

export {
  company,
  dentalServices,
  practiceLinks,
  mainNav,
  medicalRoles,
  medicalSpecialties,
  medicalPracticeTypes,
  medicalOrganizations,
};

export const SITE_URL = BASE_URL;
export const SITE_NAME = company.name;

export const contact = {
  email: company.email,
  sales: company.salesPhone,
  support: company.salesPhone,
  billing: undefined,
  street: company.address.street,
  city: company.address.city,
  region: company.address.region,
  postal: company.address.postal,
  country: company.address.country,
};

export const social: Record<string, string> = {};

export const tel = (phone: string) =>
  `tel:${phone.replace(/[^\d+]/g, "")}`;

export const cta = {
  ...baseCta,
  audit: {
    label: "Get Free Audit",
    href: baseCta.audit.href,
  },
  hire: {
    label: "Talk to HBS",
    href: "/contact",
  },
};
