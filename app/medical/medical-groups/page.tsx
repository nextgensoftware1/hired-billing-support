import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("medical-groups", "medical");

export default function Page() {
  return <MedicalPage slug="medical-groups" />;
}
