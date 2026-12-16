import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("orthopedics", "medical");

export default function Page() {
  return <MedicalPage slug="orthopedics" />;
}
