import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("endocrinology", "medical");

export default function Page() {
  return <MedicalPage slug="endocrinology" />;
}
