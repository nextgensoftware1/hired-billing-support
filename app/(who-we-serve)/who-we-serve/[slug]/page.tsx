import type { Metadata } from 'next';
import { getSolution, getSolutionSlugs, getWhoWeServeUrl } from '@/app/data/who-we-serve';
import WhoWeServeLayout from '@/app/layouts/WhoWeServeLayout';
import { notFound } from 'next/navigation';
import StructuredData from '@/app/components/StructuredData';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getSolutionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);

  if (!solution) {
    return {
      title: 'Page Not Found',
      description: 'This page does not exist.',
    };
  }

  const canonicalUrl = getWhoWeServeUrl(slug);

  return {
    title: solution.title,
    description: solution.description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      siteName: 'Hired Billing Support',
      title: solution.title,
      description: solution.description,
      url: canonicalUrl,
      type: 'website',
      images: [
        {
          url: 'https://hiredbillingsupport.com/social-sharing-banner.png',
          width: 1200,
          height: 630,
          type: 'image/png',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: solution.title,
      description: solution.description,
      images: ['https://hiredbillingsupport.com/social-sharing-banner.png'],
    },
  };
}

export default async function WhoWeServePage({ params }: PageProps) {
  const { slug } = await params;
  const solution = getSolution(slug);

  if (!solution) {
    notFound();
  }

  const canonicalUrl = getWhoWeServeUrl(slug);

  return (
    <>
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://hiredbillingsupport.com/' },
            { '@type': 'ListItem', position: 2, name: solution.title.replace(/\s*\|\s*HBS$/, ''), item: canonicalUrl },
          ],
        }}
      />
      <WhoWeServeLayout solution={solution} slug={slug} />
    </>
  );
}
