// Insurance Verification: https://hiredbillingsupport.com/dental/insurance-verification
// Words on this page: lib/dental/pages/insurance-verification.ts
// Shared layout: components/dental/DentalSubPage.tsx
import DentalSubPage, { dentalMetadata } from "@/components/dental/DentalSubPage";

export const metadata = dentalMetadata("insurance-verification");

export default function Page() {
  return <DentalSubPage slug="insurance-verification" />;
}
