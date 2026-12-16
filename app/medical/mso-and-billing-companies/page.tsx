import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("mso-and-billing-companies", "medical");

export default function Page() {
  return <MedicalPage slug="mso-and-billing-companies" />;
}
