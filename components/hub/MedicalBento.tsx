import Link from "next/link";

/** Seven medical services, each with a small picture of the actual work. Sizes vary on purpose. */

const Rows = ({ rows }: { rows: [string, string, ("ok" | "bad" | "plain")?][] }) => (
  <dl className="art art--note">
    {rows.map(([k, v, t]) => (
      <div key={k}><dt>{k}</dt><dd className={t === "ok" ? "ok" : t === "bad" ? "bad" : undefined}>{v}</dd></div>
    ))}
  </dl>
);

const Track = ({ title, steps, now }: { title: string; steps: [string, string][]; now: number }) => (
  <div className="art art--claim">
    <p className="art__code">{title}</p>
    <ol className="art__track">
      {steps.map(([s, d], i) => (
        <li key={s} className={i < now ? "is-done" : i === now ? "is-now" : ""}>{s} <span>{d}</span></li>
      ))}
    </ol>
  </div>
);

const tiles = [
  {
    href: "/medical/billing-rcm", name: "Medical Billing & RCM", size: "wide",
    said: "Claims from last week still haven't gone out.",
    art: <Rows rows={[["Encounters reviewed", "38", "ok"], ["Claims scrubbed and sent", "36", "ok"], ["Missing signatures", "2 sent to providers", "bad"]]} />,
  },
  {
    href: "/medical/coding-audits", name: "Medical Coding & Audits", size: "tall",
    said: "Every visit gets billed as a 99213, just to be safe.",
    art: (
      <div className="art art--claim">
        <p className="art__code">Follow-up visit, 99214</p>
        <p className="art__chips">
          <span className="chip chip--ok">Moderate MDM</span>
          <span className="chip chip--ok">Modifier 25</span>
          <span className="chip chip--ok">ICD-10 specific</span>
        </p>
        <ol className="art__track">
          <li className="is-done">Suggested <span>AI</span></li>
          <li className="is-done">Reviewed <span>Coder</span></li>
          <li className="is-now">Sent <span>Tue</span></li>
        </ol>
      </div>
    ),
  },
  {
    href: "/medical/ar-denial-management", name: "AR & Denial Management", size: "small",
    said: "The same denial keeps coming back.",
    art: <Rows rows={[["CO-16, missing info", "Corrected", "ok"], ["CO-197, no auth", "Appealed", "plain"]]} />,
  },
  {
    href: "/medical/prior-authorization", name: "Prior Authorization & Eligibility", size: "small",
    said: "The patient is here and the auth was never sent.",
    art: <Track title="MRI lumbar spine" steps={[["Submitted", "Mon"], ["Pended", "Wed"], ["Approved", "Thu"]]} now={2} />,
  },
  {
    href: "/medical/credentialing", name: "Credentialing & Payer Enrollment", size: "small",
    said: "She starts Monday. Is she in-network yet?",
    art: <Rows rows={[["CAQH", "Attested", "ok"], ["Medicare", "Approved", "ok"], ["Plan A", "Week 6", "plain"]]} />,
  },
  {
    href: "/medical/mips", name: "MIPS Reporting", size: "small",
    said: "We only look at MIPS in December.",
    art: (
      <div className="art">
        <div className="mini-weights" aria-hidden="true">
          <span style={{ width: "30%" }} /><span style={{ width: "30%" }} /><span style={{ width: "25%" }} /><span style={{ width: "15%" }} />
        </div>
        <p className="mini-weights__text">Quality, Cost, PI, IA</p>
        <p className="mini-weights__score">Estimated: above 75 points</p>
      </div>
    ),
  },
  {
    href: "/medical/virtual-medical-assistants", name: "Virtual Medical Assistants", size: "small",
    said: "The inbox has 140 messages and clinic starts in ten minutes.",
    art: (
      <div className="art art--call">
        <p className="bubble bubble--missed">140 unread at 7:00 am</p>
        <p className="bubble bubble--answered">Sorted by 7:45: 6 urgent, 14 refills ready to sign.</p>
      </div>
    ),
  },
];

export default function MedicalBento() {
  return (
    <ul className="bento bento--medical">
      {tiles.map((t) => (
        <li key={t.href} className={`bento__tile bento__tile--${t.size}`}>
          <Link href={t.href} className="bento__link">
            {t.art}
            <blockquote className="bento__said">“{t.said}”</blockquote>
            <h3 className="bento__name">{t.name}</h3>
          </Link>
        </li>
      ))}
    </ul>
  );
}
