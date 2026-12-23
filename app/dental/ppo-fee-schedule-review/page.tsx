// PPO Fee Schedule Review: https://hiredbillingsupport.com/dental/ppo-fee-schedule-review
// Words on this page: lib/dental/pages/ppo-fee-schedule-review.ts
// Shared layout: components/dental/DentalSubPage.tsx
import DentalSubPage, { dentalMetadata } from "@/components/dental/DentalSubPage";

export const metadata = dentalMetadata("ppo-fee-schedule-review");

export default function Page() {
  return <DentalSubPage slug="ppo-fee-schedule-review" />;
}
