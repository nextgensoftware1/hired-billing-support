import { medicalMetadata } from "@/components/medical/MedicalPage";
import MedicalPageV2 from "@/components/medical/MedicalPageV2";

export const metadata = medicalMetadata("orthopedics", "medical");

export default function Page() {
  return <MedicalPageV2 slug="orthopedics" />;
}
