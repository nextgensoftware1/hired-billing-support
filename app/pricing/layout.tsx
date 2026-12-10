import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing — Hired Billing Support',
  description:
    'Compare remote healthcare staffing rates, complete RCM pricing, and practice growth support for dental and medical practices.',
};

export default function PricingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
