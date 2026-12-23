/**
 * Fix: the About page's service list read twice in a row.
 * A scrolling ticker needs a second copy to loop, but that copy must be hidden from
 * screen readers and search engines. This ticker does that, and stops scrolling for
 * visitors who turn motion off.
 *
 * Usage: <ServiceTicker items={["Medical Billing & RCM", "AR Management", "Denial Management"]} />
 */
export default function ServiceTicker({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="fx-tick__row" aria-hidden={hidden || undefined}>
      {items.map((s) => <li key={s}>{s}</li>)}
    </ul>
  );
  return (
    <div className="fx-tick">
      <div className="fx-tick__track">{row(false)}{row(true)}</div>
      <style>{`
        .fx-tick { overflow: hidden; padding: 14px 0; border-block: 1px solid var(--paper-line); }
        .fx-tick__track { display: flex; width: max-content; animation: fxTick 40s linear infinite; }
        .fx-tick__row { display: flex; gap: 36px; margin: 0; padding: 0 18px; list-style: none; white-space: nowrap; font-weight: 600; color: var(--paper); }
        .fx-tick__row li::after { content: "•"; margin-left: 36px; color: var(--signal-text); }
        @keyframes fxTick { to { transform: translateX(-50%); } }
        @media (prefers-reduced-motion: reduce) {
          .fx-tick__track { animation: none; width: auto; }
          .fx-tick__row[aria-hidden] { display: none; }
          .fx-tick__row { flex-wrap: wrap; white-space: normal; row-gap: 8px; }
        }
      `}</style>
    </div>
  );
}
