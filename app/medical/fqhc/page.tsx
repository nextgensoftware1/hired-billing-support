import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("fqhc", "medical");

export default function Page() {
  return <MedicalPage slug="fqhc" />;
}
