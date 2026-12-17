import Link from "next/link";
import { HAS_SOC2_REPORT, ROUTES } from "@/config/company";
import styles from "./compliance.module.css";

/**
 * Replaces the top-bar "HIPAA Compliant" and "SOC 2 Aligned" badges.
 *
 * Why: no government body certifies a company as "HIPAA compliant", and
 * "SOC 2" implies a CPA attestation report. Both are common FTC / client-
 * contract exposure points. These versions are accurate and still sell.
 */
export default function TrustBadges() {
  return (
    <span className={styles.badges}>
      <span className={styles.badge}>
        <span aria-hidden="true">🛡</span>
        <Link href={ROUTES.hipaa}>HIPAA-ready · We sign BAAs</Link>
      </span>
      <span className={styles.badge}>
        <span aria-hidden="true">🔒</span>
        <Link href={ROUTES.hipaa}>
          {HAS_SOC2_REPORT ? "SOC 2 Type II report available" : "Controls mapped to SOC 2 criteria"}
        </Link>
      </span>
    </span>
  );
}
