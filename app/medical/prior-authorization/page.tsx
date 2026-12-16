import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("prior-authorization", "medical");

export default function Page() {
  return <MedicalPage slug="prior-authorization" />;
}
