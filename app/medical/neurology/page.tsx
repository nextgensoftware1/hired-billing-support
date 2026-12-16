import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("neurology", "medical");

export default function Page() {
  return <MedicalPage slug="neurology" />;
}
