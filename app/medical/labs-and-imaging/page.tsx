import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("labs-and-imaging", "medical");

export default function Page() {
  return <MedicalPage slug="labs-and-imaging" />;
}
