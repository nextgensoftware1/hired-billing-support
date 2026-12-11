import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Medical & Dental Billing Pricing | Hired Billing Support',
  description:
    'Remote medical and dental billing specialists from $7/hour and full RCM at 5% of collections. See your savings by role and get a custom quote.',
};

export default function PricingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
