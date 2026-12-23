// Dental Billing & Claims: https://hiredbillingsupport.com/dental/billing
// Words on this page: lib/dental/pages/billing-and-claims.ts
// Shared layout: components/dental/DentalSubPage.tsx
import DentalSubPage, { dentalMetadata } from "@/components/dental/DentalSubPage";

export const metadata = dentalMetadata("billing");

export default function Page() {
  return <DentalSubPage slug="billing" />;
}
