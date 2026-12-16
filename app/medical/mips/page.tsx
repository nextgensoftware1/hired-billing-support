import MedicalPage, { medicalMetadata } from "@/components/medical/MedicalPage";

export const metadata = medicalMetadata("mips", "medical");

export default function Page() {
  return <MedicalPage slug="mips" />;
}
