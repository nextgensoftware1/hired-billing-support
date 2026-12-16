import type { Metadata } from "next";
import MedicalSubPage from "@/components/medical/MedicalSubPage";
import { allMedicalPages, getMedicalPage } from "@/lib/medical";

export function generateStaticParams() {
  return allMedicalPages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const page = getMedicalPage(slug);
    return page ? { title: page.metaTitle, description: page.metaDescription, alternates: { canonical: `/medical/${slug}` } } : {};
  });
}

export default async function MedicalDetailRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <MedicalSubPage slug={slug} />;
}
