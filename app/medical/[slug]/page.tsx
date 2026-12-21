import type { Metadata } from "next";
import { medicalMetadata } from "@/components/medical/MedicalPage";
import MedicalPageV2 from "@/components/medical/MedicalPageV2";
import { allMedicalPages } from "@/lib/medical";

export function generateStaticParams() {
  return allMedicalPages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => medicalMetadata(slug, "medical"));
}

export default async function MedicalDetailRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <MedicalPageV2 slug={slug} />;
}
