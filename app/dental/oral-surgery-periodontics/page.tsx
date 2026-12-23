// Oral surgery & perio: https://hiredbillingsupport.com/dental/oral-surgery-periodontics
// Words on this page: lib/dental/pages/oral-surgery-and-perio.ts
// Shared layout: components/dental/DentalSubPage.tsx
import DentalSubPage, { dentalMetadata } from "@/components/dental/DentalSubPage";

export const metadata = dentalMetadata("oral-surgery-periodontics");

export default function Page() {
  return <DentalSubPage slug="oral-surgery-periodontics" />;
}
