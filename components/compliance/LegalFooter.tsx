import Link from "next/link";
import { COMPANY, ROUTES, fullAddress } from "@/config/company";
import PrivacyChoicesButton from "./PrivacyChoicesButton";
import styles from "./compliance.module.css";

/**
 * "Trust & Compliance" footer column + legal bottom line.
 *
 *   In your existing footer:
 *     <LegalFooterColumn />        // replaces the current Trust & Compliance column
 *     <LegalFooterBottom />        // replaces "© 2026 Hired Billing Support. All rights reserved."
 */
export function LegalFooterColumn() {
  return (
    <div className={styles.footer}>
      <p className={styles.footerHeading}>Trust &amp; Compliance</p>
      <ul className={styles.footerList}>
        <li><Link href={ROUTES.privacy}>Privacy Policy</Link></li>
        <li><Link href={ROUTES.terms}>Terms of Service</Link></li>
        <li><Link href={ROUTES.sms}>SMS Terms &amp; Conditions</Link></li>
        <li><Link href={ROUTES.communications}>Communications Policy</Link></li>
        <li><Link href={ROUTES.cookies}>Cookie Policy</Link></li>
        <li><Link href={ROUTES.hipaa}>HIPAA &amp; Security</Link></li>
        <li><Link href={ROUTES.accessibility}>Accessibility</Link></li>
        <li><PrivacyChoicesButton>Your Privacy Choices</PrivacyChoicesButton></li>
      </ul>
    </div>
  );
}

export function LegalFooterBottom() {
  const year = new Date().getFullYear();
  return (
    <p className={`${styles.footer} ${styles.footerBottom}`}>
      © {year} {COMPANY.legalName}. All rights reserved. {fullAddress()} ·{" "}
      <a href={`tel:${COMPANY.phones.supportTel}`}>{COMPANY.phones.support}</a> ·{" "}
      <a href={`mailto:${COMPANY.emails.general}`}>{COMPANY.emails.general}</a>.{" "}
      {COMPANY.shortName} provides billing and administrative support services and is not a law firm or a
      healthcare provider. Please do not submit patient information through this website. Calls may be
      recorded for quality and training.
    </p>
  );
}
