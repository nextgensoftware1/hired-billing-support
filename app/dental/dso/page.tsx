// Multi-location / DSO: https://hiredbillingsupport.com/dental/dso
// Words on this page: lib/dental/pages/multi-location-dso.ts
// Shared layout: components/dental/DentalSubPage.tsx
import DentalSubPage, { dentalMetadata } from "@/components/dental/DentalSubPage";

export const metadata = dentalMetadata("dso");

export default function Page() {
  return <DentalSubPage slug="dso" />;
}
