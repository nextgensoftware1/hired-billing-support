import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("payers", "medical");

export default function Page() {
  return <MedicalPage slug="payers" />;
}
