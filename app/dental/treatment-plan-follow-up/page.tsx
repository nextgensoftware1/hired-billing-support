// Treatment Plan Follow-Up: https://hiredbillingsupport.com/dental/treatment-plan-follow-up
// Words on this page: lib/dental/pages/treatment-plan-follow-up.ts
// Shared layout: components/dental/DentalSubPage.tsx
import DentalSubPage, { dentalMetadata } from "@/components/dental/DentalSubPage";

export const metadata = dentalMetadata("treatment-plan-follow-up");

export default function Page() {
  return <DentalSubPage slug="treatment-plan-follow-up" />;
}
