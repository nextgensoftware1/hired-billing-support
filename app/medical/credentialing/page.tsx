import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("credentialing", "medical");

export default function Page() {
  return <MedicalPage slug="credentialing" />;
}
