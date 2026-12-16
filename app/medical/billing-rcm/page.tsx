import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("billing-rcm", "medical");

export default function Page() {
  return <MedicalPage slug="billing-rcm" />;
}
