// Orthodontics: https://hiredbillingsupport.com/dental/orthodontics
// Words on this page: lib/dental/pages/orthodontics.ts
// Shared layout: components/dental/DentalSubPage.tsx
import DentalSubPage, { dentalMetadata } from "@/components/dental/DentalSubPage";

export const metadata = dentalMetadata("orthodontics");

export default function Page() {
  return <DentalSubPage slug="orthodontics" />;
}
