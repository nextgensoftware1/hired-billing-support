import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("psychiatry", "medical");

export default function Page() {
  return <MedicalPage slug="psychiatry" />;
}
