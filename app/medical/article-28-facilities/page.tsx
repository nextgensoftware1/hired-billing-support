import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("article-28-facilities", "medical");

export default function Page() {
  return <MedicalPage slug="article-28-facilities" />;
}
