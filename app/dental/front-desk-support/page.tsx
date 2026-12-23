// Calls & Front Desk Support: https://hiredbillingsupport.com/dental/front-desk-support
// Words on this page: lib/dental/pages/calls-and-front-desk-support.ts
// Shared layout: components/dental/DentalSubPage.tsx
import DentalSubPage, { dentalMetadata } from "@/components/dental/DentalSubPage";

export const metadata = dentalMetadata("front-desk-support");

export default function Page() {
  return <DentalSubPage slug="front-desk-support" />;
}
