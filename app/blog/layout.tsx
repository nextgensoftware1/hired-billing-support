import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Healthcare Operations Blog | Hired Billing Support',
  description: 'Insights on healthcare billing, revenue cycle management, operations and practice growth.',
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
