import { headers } from 'next/headers';

type StructuredDataProps = {
  data: Record<string, unknown>;
};

export default async function StructuredData({ data }: StructuredDataProps) {
  const nonce = (await headers()).get('x-nonce');
  if (!nonce) {
    throw new Error('Missing CSP nonce from proxy request.');
  }

  const json = JSON.stringify(data).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
