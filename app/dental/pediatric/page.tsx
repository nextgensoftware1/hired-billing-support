// Pediatric: https://hiredbillingsupport.com/dental/pediatric
// Words on this page: lib/dental/pages/pediatric.ts
// Shared layout: components/dental/DentalSubPage.tsx
import DentalSubPage, { dentalMetadata } from "@/components/dental/DentalSubPage";

export const metadata = dentalMetadata("pediatric");

export default function Page() {
  return <DentalSubPage slug="pediatric" />;
}
