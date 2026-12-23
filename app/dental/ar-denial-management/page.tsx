// AR & Denial Recovery: https://hiredbillingsupport.com/dental/ar-denial-management
// Words on this page: lib/dental/pages/ar-and-denial-recovery.ts
// Shared layout: components/dental/DentalSubPage.tsx
import DentalSubPage, { dentalMetadata } from "@/components/dental/DentalSubPage";

export const metadata = dentalMetadata("ar-denial-management");

export default function Page() {
  return <DentalSubPage slug="ar-denial-management" />;
}
