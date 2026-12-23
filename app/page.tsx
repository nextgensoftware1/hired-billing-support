import Icon from '@/components/homepage/Icon';
import Intro from '@/components/homepage/Intro';
import ProblemFilter from '@/components/homepage/ProblemFilter';
import { Closing, Faq, ProblemCard } from '@/components/homepage/Blocks';
import { JsonLd, faqLd } from '@/components/homepage/Seo';
import CtaNote from '@/components/compliance/CtaNote';
import {
  aiFlow, aiPoints, audienceCards, faqs, model, sampleWorkflow, security, services, specialties, ticker,
} from '@/lib/content';
import { problems } from '@/lib/problems';

const n = (i: number) => String(i + 1).padStart(2, '0');

export default function Home() {
  return (
    <div className="home-page">
      <>
      <Intro />
      <JsonLd data={faqLd(faqs)} />

      {/* ---------- Hero ---------- */}
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="eyebrow">Operational infrastructure for healthcare</p>
            <h1>Your practice should grow <em>without the</em> operational chaos.</h1>
            <p className="hero-aud mono">For dental practices · medical practices · growing practices</p>
            <p className="lead">
              Hired Billing Support is a remote team of RCM specialists, dental and medical billers, AR experts and
              virtual assistants, embedded in your practice&apos;s workflow.
            </p>
            <div className="actions">
              <a className="btn btn-signal btn-lg" href="/hire">Get a free consultation <Icon name="arrow" size={18} /></a>
              <a className="btn btn-ghost btn-lg" href="/pricing">Cost &amp; ROI calculator</a>
            </div>
            <CtaNote kind="consultation" className="home-cta-note" />
          </div>
          <div className="workflow-card">
            <div className="workflow-head">
              <span className="mono">Sample workflow</span>
              <span className="mono muted">Illustrative</span>
            </div>
            <ol>
              {sampleWorkflow.map((s, i) => (
                <li key={s.label}>
                  <span className="wf-dot"><Icon name="check" size={14} stroke={3} /></span>
                  <span className="wf-label">{s.label}<small>{s.who}</small></span>
                  <span className="mono wf-n">{n(i)}</span>
                </li>
              ))}
            </ol>
            <p className="workflow-foot"><span className="pulse" /> Handled by your embedded team</p>
          </div>
        </div>
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[...ticker, ...ticker].map((t, i) => <span key={i}>{t}<b>✦</b></span>)}
          </div>
        </div>
      </section>

      {/* ---------- Specialties ---------- */}
      <section className="specialties" aria-label="Specialties">
        <div className="wrap specialties-in">
          <p className="mono">Support for healthcare teams across</p>
          <ul>{specialties.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </section>

      {/* ---------- Who we serve ---------- */}
      <section id="who" className="section" aria-labelledby="who-h">
        <div className="wrap">
          <p className="eyebrow">Who we serve</p>
          <h2 id="who-h" className="wide">Built for dental practices, medical practices <em>and growing practices.</em></h2>
          <div className="aud-grid">
            {audienceCards.map((a) => (
              <a key={a.key} href={a.href} className={`aud aud-${a.key}`}>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
                <ul>{a.items.map((it) => <li key={it}><Icon name="check" size={16} stroke={2.6} />{it}</li>)}</ul>
                <span className="aud-more">{a.more} <Icon name="arrow" size={16} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Everyday problems, solved ---------- */}
      <section id="problems" className="section paper-warm" aria-labelledby="prob-h">
        <div className="wrap">
          <div className="split-head">
            <div>
              <p className="eyebrow">Problems we solve</p>
              <h2 id="prob-h">Everyday billing problems. <em>Practical fixes.</em></h2>
            </div>
            <p className="lead">Common dental billing, medical billing and practice growth problems. Pick your practice type, then open any card to see why it happens and how we fix it.</p>
          </div>
          <ProblemFilter>
            {problems.map((p) => <ProblemCard key={p.slug} p={p} />)}
          </ProblemFilter>
        </div>
      </section>

      {/* ---------- A different model ---------- */}
      <section className="section" aria-labelledby="model-h">
        <div className="wrap">
          <div className="split-head">
            <div>
              <p className="eyebrow">A different model</p>
              <h2 id="model-h">Not outsourcing. <em>Operational infrastructure.</em></h2>
            </div>
            <p className="lead">We don&apos;t sell hours. We embed trained specialists into your EHR, your tools and your standards.</p>
          </div>
          <div className="model-grid">
            {model.map((m, i) => (
              <article key={m.kicker} className="model">
                <p className="mono model-k"><span>{n(i)}</span>{m.kicker}</p>
                <h3>{m.title} <em>{m.em}</em></h3>
                <p>{m.body}</p>
                {m.tags && <div className="tags">{m.tags.map((t) => <span key={t} className="mono">{t}</span>)}</div>}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section id="services" className="section paper-warm" aria-labelledby="svc-h">
        <div className="wrap">
          <p className="eyebrow">What we operate</p>
          <h2 id="svc-h">The full operational <em>stack.</em></h2>
          <p className="lead sub">Revenue cycle management, dental and medical billing, AR recovery, prior authorization, insurance verification and front desk support, as a single service or a full team.</p>
          <div className="svc-grid">
            {services.map((s) => (
              <a key={s.title} href={s.href} className="svc">
                <span className="svc-ico"><Icon name={s.icon} size={22} /></span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className="svc-more mono">Learn more <Icon name="arrow" size={14} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- AI + human ---------- */}
      <section className="section" aria-labelledby="ai-h">
        <div className="wrap ai-in">
          <div>
            <p className="eyebrow">The AI + human advantage</p>
            <h2 id="ai-h">AI does the lifting. <em>People do the thinking.</em></h2>
            <ol className="ai-list">
              {aiPoints.map((a, i) => (
                <li key={a.title}>
                  <span className="mono">{n(i)}</span>
                  <div><h3>{a.title}</h3><p>{a.body}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="flow" role="img" aria-label="A claim moves through intake, AI scrub, specialist queue and human judgment, ending in faster reimbursement and cleaner books.">
            {aiFlow.map((f, i) => (
              <div key={f} className={`flow-step ${i === 3 ? 'human' : ''}`}>
                <span className="mono">Layer {n(i)}</span>
                <strong>{f}</strong>
              </div>
            ))}
            <div className="flow-out">
              <Icon name="check" size={18} stroke={3} />
              <span>Faster reimbursement. <em>Cleaner books.</em></span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Security ---------- */}
      <section className="section paper-warm" aria-labelledby="sec-h">
        <div className="wrap">
          <div className="split-head">
            <div>
              <p className="eyebrow">Security &amp; workflow</p>
              <h2 id="sec-h">Discuss your requirements <em>before an engagement.</em></h2>
            </div>
            <div className="home-security-cta">
              <a className="btn btn-ink btn-lg" href="/hire"><Icon name="lock" size={18} /> Ask about security</a>
              <CtaNote kind="security" className="home-cta-note" />
            </div>
          </div>
          <div className="sec-grid">
            {security.map((s) => (
              <article key={s.title} className="sec-card">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Faq faqs={faqs} />
      <Closing />
      </>
    </div>
  );
}
