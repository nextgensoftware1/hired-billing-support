import type { ReactNode } from "react";
import { COMPANY, ROUTES, STAT_BASIS } from "@/config/company";

/**
 * Asterisk disclaimers for marketing claims that could be used against HBS
 * (performance stats, testimonials, compliance/security claims, pricing, etc.).
 *
 * Usage:
 *   <h3>+27%<Asterisk id="results" /> average monthly collections</h3>
 *   ...
 *   <Footnotes ids={["results"]} />   // place at the bottom of the same section/page
 *
 * FTC rule of thumb: a footnote may QUALIFY a claim, never CONTRADICT it.
 * If a claim isn't true without the footnote, reword the claim itself.
 */

export const FOOTNOTES = {
  results: {
    mark: "*",
    text: `Average results across selected ${COMPANY.shortName} medical clients over ${STAT_BASIS.collectionsPeriod}. Results are not typical or guaranteed and depend on specialty, payer mix, claim volume, documentation quality and payer behavior.`,
  },
  arDays: {
    mark: "**",
    text: `Average change in days in accounts receivable for selected clients from onboarding through ${STAT_BASIS.arPeriod}. Individual results vary.`,
  },
  testimonial: {
    mark: "†",
    text: `Client testimonials reflect individual experiences and are shared with permission. Testimonial providers were not compensated. Your results may differ.`,
  },
  calculator: {
    mark: "*",
    text: `Calculator results are estimates for illustration only, based on the figures you enter and general industry assumptions. They are not a quote, guarantee or financial advice.`,
  },
  hipaa: {
    mark: "*",
    text: `${COMPANY.shortName} acts as a HIPAA business associate and signs a Business Associate Agreement before accessing protected health information. HIPAA compliance is not certified by any government agency.`,
    link: { href: ROUTES.hipaa, label: "HIPAA & Security" },
  },
  security: {
    mark: "*",
    text: `Describes controls ${COMPANY.shortName} maintains. No system is completely secure. Our security overview is available on request.`,
    link: { href: ROUTES.hipaa, label: "HIPAA & Security" },
  },
  soc2: {
    mark: "*",
    text: `Our controls are mapped to the AICPA SOC 2 Trust Services Criteria. This is not a SOC 2 attestation report.`,
  },
  turnaround: {
    mark: "*",
    text: `Typical timeframe once access, documents and client approvals are in place. Payer processing times are outside our control.`,
  },
  pricing: {
    mark: "*",
    text: `Pricing is indicative and subject to a written Service Agreement. Final fees depend on specialty, volume and scope.`,
  },
  freeAudit: {
    mark: "*",
    text: `Free review covers a high-level workflow assessment. Review of patient-level data requires a signed Business Associate Agreement. No obligation to purchase.`,
  },
  aiChat: {
    mark: "*",
    text: `Automated AI assistant. Responses may be inaccurate and are not professional advice. Do not share patient information.`,
  },
} as const;

export type FootnoteId = keyof typeof FOOTNOTES;

export function Asterisk({ id }: { id: FootnoteId }) {
  const f = FOOTNOTES[id];
  return (
    <sup>
      <a
        href={`#fn-${id}`}
        aria-describedby={`fn-${id}`}
        style={{ textDecoration: "none", color: "inherit", marginLeft: 1 }}
      >
        {f.mark}
      </a>
    </sup>
  );
}

export function Footnotes({ ids, children }: { ids: FootnoteId[]; children?: ReactNode }) {
  return (
    <div
      role="note"
      style={{ fontSize: "0.8rem", lineHeight: 1.5, color: "#4b5563", marginTop: 16 }}
    >
      {ids.map((id) => {
        const f = FOOTNOTES[id];
        return (
          <p id={`fn-${id}`} key={id} style={{ margin: "0 0 6px" }}>
            {f.mark} {f.text}
            {"link" in f && f.link ? (
              <>
                {" "}
                <a href={f.link.href}>{f.link.label}</a>.
              </>
            ) : null}
          </p>
        );
      })}
      {children}
    </div>
  );
}
