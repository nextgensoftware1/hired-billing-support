import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("new-practices", "medical");

export default function Page() {
  return <MedicalPage slug="new-practices" />;
}
