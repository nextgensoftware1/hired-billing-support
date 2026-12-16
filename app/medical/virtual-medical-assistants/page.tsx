import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("virtual-medical-assistants", "medical");

export default function Page() {
  return <MedicalPage slug="virtual-medical-assistants" />;
}
