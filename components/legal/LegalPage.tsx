import Link from "next/link";
import type { ReactNode } from "react";
import { COMPANY, ROUTES } from "@/config/company";
import styles from "./legal.module.css";

export type LegalSection = { id: string; title: string; body: ReactNode };

type Props = {
  title: string;
  lastUpdated: string;
  effective?: string;
  intro?: ReactNode;
  sections: LegalSection[];
  showToc?: boolean;
};

/** Shared layout for every legal page: title, dates, table of contents, numbered sections. */
export default function LegalPage({
  title,
  lastUpdated,
  effective,
  intro,
  sections,
  showToc = true,
}: Props) {
  return (
    <main className={styles.page}>
      <h1>{title}</h1>
      <p className={styles.meta}>
        {COMPANY.legalName}
        {effective ? ` · Effective date: ${effective}` : ""} · Last updated: {lastUpdated}
      </p>

      {intro ? <div className={styles.intro}>{intro}</div> : null}

      {showToc && sections.length > 4 ? (
        <nav className={styles.toc} aria-label="Contents">
          <strong>Contents</strong>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
      ) : null}

      {sections.map((s, i) => (
        <section key={s.id} aria-labelledby={s.id}>
          <h2 id={s.id}>
            {i + 1}. {s.title}
          </h2>
          {s.body}
        </section>
      ))}

      <div className={styles.related}>
        <strong>Related policies: </strong>
        {(
          [
          [ROUTES.privacy, "Privacy Policy"],
          [ROUTES.terms, "Terms of Service"],
          [ROUTES.sms, "SMS Terms"],
          [ROUTES.communications, "Communications Policy"],
          [ROUTES.cookies, "Cookie Policy"],
          [ROUTES.hipaa, "HIPAA & Security"],
          [ROUTES.accessibility, "Accessibility"],
          ] as const
        ).map(([href, label], i) => (
          <span key={href}>
            {i > 0 ? " · " : null}
            <Link href={href}>{label}</Link>
          </span>
        ))}
      </div>
    </main>
  );
}

export { styles as legalStyles };
