import Link from "next/link";
import type { ReactNode } from "react";
import { ROUTES } from "@/config/company";
import styles from "./cta.module.css";

/**
 * Shared layout for the CTA pages (/contact, /hire, /free-audit, /request-a-call).
 * Hero band → two columns (content | sticky form card) → trust strip → footnotes.
 * Renders INSIDE your existing site header/footer (app/layout.tsx).
 */
export default function CtaLayout({
  eyebrow,
  title,
  lead,
  formTitle,
  formSub,
  form,
  children,
  footnotes,
}: {
  eyebrow: string;
  title: string;
  lead: ReactNode;
  formTitle: string;
  formSub?: ReactNode;
  form: ReactNode;
  children: ReactNode;
  footnotes?: ReactNode;
}) {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1>{title}</h1>
          <p className={styles.lead}>{lead}</p>
        </div>
      </section>

      <div className={styles.grid}>
        <div className={styles.content}>{children}</div>
        <aside className={styles.formCol} aria-label={formTitle}>
          <div className={styles.formCard}>
            <h2 className={styles.formTitle}>{formTitle}</h2>
            {formSub ? <p className={styles.formSub}>{formSub}</p> : null}
            {form}
          </div>
        </aside>
      </div>

      <TrustStrip />

      {footnotes ? <div className={styles.footnotes}>{footnotes}</div> : null}
    </main>
  );
}

/** Four trust points. Every statement must stay TRUE — see CHANGES.md, section C. */
export function TrustStrip() {
  return (
    <section className={styles.trust} aria-label="How we protect your practice">
      <div className={styles.trustInner}>
        <div className={styles.trustItem}>
          <h3>BAA before any PHI</h3>
          <p>We sign a Business Associate Agreement before we access any patient information.</p>
        </div>
        <div className={styles.trustItem}>
          <h3>Patient data stays with you</h3>
          <p>
            We work inside your PM, EHR and clearinghouse. We don&apos;t keep a separate patient database.{" "}
            <Link href={ROUTES.hipaa}>How we protect PHI</Link>
          </p>
        </div>
        <div className={styles.trustItem}>
          <h3>Access you control</h3>
          <p>Named, MFA-protected accounts that you provision and can revoke at any time.</p>
        </div>
        <div className={styles.trustItem}>
          <h3>Your contact details stay private</h3>
          <p>
            We never sell or share your number for marketing. Reply STOP to any text.{" "}
            <Link href={ROUTES.privacy}>Privacy Policy</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export { styles as ctaStyles };
