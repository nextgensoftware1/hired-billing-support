import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("ob-gyn", "medical");

export default function Page() {
  return <MedicalPage slug="ob-gyn" />;
}
