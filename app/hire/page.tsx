// Hire Now: https://hiredbillingsupport.com/hire
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import HireForm from "@/components/hire/HireForm";
import "@/components/hire/hire.css";

const title = "Hire a Remote Billing or Front-Desk Specialist | HBS";
const description = "Hire a trained dental or medical billing, coding, verification or front-desk specialist from $7 to $12 an hour. Pick a role and hours; get a written plan in one business day.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/hire` },
  openGraph: { title, description, url: `${SITE_URL}/hire`, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

const STEPS = [
  { t: "Today", d: "You choose the role and hours." },
  { t: "1 business day", d: "We send a candidate plan and your rate in writing." },
  { t: "Before day one", d: "We sign the BAA and you give system access." },
  { t: "10–14 business days", d: "Your specialist starts working inside your software." },
];

export default function HirePage() {
  return (
    <div className="hire">
      <header className="hire-hero">
        <div className="wrap hire-hero__grid">
          <div>
            <p className="hire-kicker">Hire Now</p>
            <h1>Add a trained specialist to your team</h1>
            <p className="hire-intro">
              Pick the role and hours. We send a plan and a written rate within one business day, and your specialist works inside
              your own software.
            </p>
          </div>
          <ol className="hire-steps">
            {STEPS.map((s) => <li key={s.t}><strong>{s.t}</strong><span>{s.d}</span></li>)}
          </ol>
        </div>
      </header>
      <section className="wrap hire-body" aria-label="Hire form">
        <HireForm />
        <aside className="hire-side">
          <blockquote>“The support they gave me is priceless.”</blockquote>
          <p><strong>Dr. Ruth Parkin-Edwin, DMD, MS</strong> Edwin Dental Specialists</p>
          <ul>
            <li>20 hours a week minimum per specialist</li>
            <li>Same rates for dental and medical</li>
            <li>No per-claim fees</li>
            <li>HIPAA-trained team, BAA signed first</li>
          </ul>
          <p className="hire-side__alt">Not sure which role? <Link href="/free-audit">Get a free audit</Link> and we&apos;ll recommend one. Prefer the whole revenue cycle? <Link href="/pricing#rcm">See Complete RCM</Link>.</p>
        </aside>
      </section>
    </div>
  );
}
