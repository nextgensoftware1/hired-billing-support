import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("care-coordination", "medical");

export default function Page() {
  return <MedicalPage slug="care-coordination" />;
}
