import Link from "next/link";
import { cta } from "@/lib/site";

/**
 * Fix: three labels for one action ("Talk to HBS", "Explore Partnership", "Hire Now").
 * Use this everywhere a hire button appears, so the text and link never drift apart.
 *
 * Usage: <HireNowButton /> or <HireNowButton variant="secondary" />
 */
export default function HireNowButton({ variant = "secondary", className = "" }: { variant?: "primary" | "secondary" | "light"; className?: string }) {
  return (
    <Link href={cta.hire.href} className={`btn btn--${variant} ${className}`.trim()}>
      {cta.hire.label}
    </Link>
  );
}
