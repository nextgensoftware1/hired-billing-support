import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("coding-audits", "medical");

export default function Page() {
  return <MedicalPage slug="coding-audits" />;
}
