import type { Problem } from '@/lib/homepage-problems';
import { contact, tel } from '@/lib/site';
import CtaNote from '@/components/compliance/CtaNote';
import Icon from './Icon';


/** Problem card that opens to show why it happens and how we fix it. All text is in the page HTML for search engines. */
/** Problem card that opens to show why it happens and how we fix it. All text is in the page HTML for search engines. */
export function ProblemCard({ p }: { p: Problem }) {
  return (
    <details className="prob" data-aud={p.audience}>
      <summary>
        <h3>{p.title}</h3>
        <p>{p.short}</p>
        <span className="prob-more"><span className="when-closed">See how we fix it</span><span className="when-open">Hide</span> <Icon name="plus" size={15} /></span>
      </summary>
      <div className="prob-body">
        <h4>Why it happens</h4>
        <p>{p.why}</p>
        <h4>How we fix it</h4>
        <ol>{p.fix.map((f) => <li key={f.title}><strong>{f.title}.</strong> {f.body}</li>)}</ol>
        <a href="/hire" className="prob-cta">Fix this with us <Icon name="arrow" size={15} /></a>
        <CtaNote kind="fixWorkflow" />
      </div>
    </details>
  );
}

export function Faq({ faqs, title = <>Questions <em>we hear often.</em></> }: { faqs: { q: string; a: string }[]; title?: React.ReactNode }) {
  return (
    <section className="section" aria-labelledby="faq-h">
      <div className="wrap faq-in">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-h">{title}</h2>
        </div>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary><h3>{f.q}</h3><span className="faq-ico"><Icon name="plus" size={18} /></span></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Closing({ title = <>More patient care. <em>Less administrative burden.</em></> }: { title?: React.ReactNode }) {
  return (
    <section className="closing" aria-label="Contact us">
      <div className="wrap closing-in">
        <h2>{title}</h2>
        <p className="lead">Tell us where the work is piling up. We&apos;ll scope the right team for your practice.</p>
        <div className="actions">
          <a className="btn btn-signal btn-lg" href="/request-a-call">Request a call <Icon name="arrow" size={18} /></a>
          <a className="btn btn-ghost btn-lg" href={tel(contact.sales)}><Icon name="phone" size={18} className="phone-icon-ringing" /> {contact.sales}</a>
        </div>
        <CtaNote kind="requestCall" />
      </div>
    </section>
  );
}
