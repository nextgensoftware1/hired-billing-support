// Solo & family practice: https://hiredbillingsupport.com/dental/general-family
// Words on this page: lib/dental/pages/solo-and-family-practice.ts
// Shared layout: components/dental/DentalSubPage.tsx
import DentalSubPage, { dentalMetadata } from "@/components/dental/DentalSubPage";

export const metadata = dentalMetadata("general-family");

export default function Page() {
  return <DentalSubPage slug="general-family" />;
}
