import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("small-practices", "medical");

export default function Page() {
  return <MedicalPage slug="small-practices" />;
}
