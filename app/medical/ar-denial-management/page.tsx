import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("ar-denial-management", "medical");

export default function Page() {
  return <MedicalPage slug="ar-denial-management" />;
}
