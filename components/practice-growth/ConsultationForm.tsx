'use client';

import { useRef, useState } from 'react';
import {
  CONSENT_TEXT, CONTACT_TIMES, LOCATION_OPTIONS, ORGANIZATION_TYPES, SERVICE_OPTIONS, US_STATES,
  validateConsultation, type ConsultationInput, type FieldErrors,
} from '@/lib/practice-growth/validation';
import { SITE } from '@/lib/practice-growth/practice-growth-content';
import { track } from '@/lib/practice-growth/analytics';
import { Warn } from './Icons';

type Status = { kind: 'idle' | 'sending' | 'ok' | 'err'; msg?: string };

export default function ConsultationForm({ endpoint = '/api/practice-growth' }: { endpoint?: string }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [tried, setTried] = useState(false);
  const started = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  const read = (): Partial<ConsultationInput> => {
    const fd = new FormData(formRef.current!);
    const g = (k: string) => String(fd.get(k) ?? '').trim();
    return {
      full_name: g('full_name'), business_name: g('business_name'), email: g('email'), phone: g('phone'),
      organization_type: g('organization_type'), state: g('state'),
      locations: g('locations') || undefined, contact_time: g('contact_time') || undefined,
      services: fd.getAll('services').map(String), message: g('message') || undefined,
      contact_consent: fd.get('contact_consent') === 'yes', website: g('website'),
    };
  };

  const onChange = () => { if (tried) setErrors(validateConsultation(read())); };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTried(true);
    const data = read();
    const errs = validateConsultation(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus({ kind: 'err', msg: 'Please correct the highlighted fields.' });
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (data.website) return; // honeypot: silently drop bots
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, page: window.location.pathname }),
      });
      if (!res.ok) throw new Error(String(res.status));
      // Analytics receives categories only: no names, emails, phones, state or free text.
      track('generate_lead', {
        form_name: 'practice_growth_consultation',
        organization_type: data.organization_type!,
        service_count: data.services!.length,
        services_selected: data.services!.join('|'),
      });
      formRef.current?.reset();
      setTried(false);
      setStatus({ kind: 'ok', msg: 'Thank you. A member of our team will contact you within one business day.' });
    } catch {
      setStatus({ kind: 'err' });
    }
  };

  const f = (key: keyof ConsultationInput, extra = '') => `f${errors[key] ? ' is-invalid' : ''}${extra ? ' ' + extra : ''}`;
  const err = (key: keyof ConsultationInput) => <div className="err" id={`f-${key}-err`}>{errors[key]}</div>;
  const aria = (key: keyof ConsultationInput) => ({ 'aria-invalid': !!errors[key], 'aria-describedby': `f-${key}-err` });

  return (
    <form
      ref={formRef} className="form" id="consult-form" noValidate aria-labelledby="form-title"
      onSubmit={onSubmit} onChange={onChange}
      onFocus={() => { if (!started.current) { started.current = true; track('hbs_form_start'); } }}
    >
      <h3 id="form-title">Request your consultation</h3>
      <p className="small" style={{ marginBottom: 16 }}>
        Takes about a minute. Fields marked <span className="req" aria-hidden="true">*</span><span className="sr-only">with an asterisk</span> are required.
      </p>
      <div className="phi-warn" role="note">
        <Warn />
        <span><strong>Business inquiries only.</strong> Please don&apos;t enter patient names, health details or medical records.</span>
      </div>

      <div className="form-grid">
        <div className={f('full_name')}>
          <label htmlFor="f-name">Full name <span className="req" aria-hidden="true">*</span></label>
          <input id="f-name" name="full_name" type="text" autoComplete="name" required maxLength={100} {...aria('full_name')} />{err('full_name')}
        </div>
        <div className={f('business_name')}>
          <label htmlFor="f-biz">Business name <span className="req" aria-hidden="true">*</span></label>
          <input id="f-biz" name="business_name" type="text" autoComplete="organization" required maxLength={150} {...aria('business_name')} />{err('business_name')}
        </div>
        <div className={f('email')}>
          <label htmlFor="f-email">Business email <span className="req" aria-hidden="true">*</span></label>
          <input id="f-email" name="email" type="email" autoComplete="email" required maxLength={150} {...aria('email')} />{err('email')}
        </div>
        <div className={f('phone')}>
          <label htmlFor="f-phone">Business phone <span className="req" aria-hidden="true">*</span></label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" required maxLength={25} {...aria('phone')} />{err('phone')}
        </div>
        <div className={f('organization_type')}>
          <label htmlFor="f-type">Organization type <span className="req" aria-hidden="true">*</span></label>
          <select id="f-type" name="organization_type" required defaultValue="" {...aria('organization_type')}>
            <option value="">Select one</option>
            {ORGANIZATION_TYPES.map((o) => <option key={o}>{o}</option>)}
          </select>{err('organization_type')}
        </div>
        <div className={f('state')}>
          <label htmlFor="f-state">State <span className="req" aria-hidden="true">*</span></label>
          <select id="f-state" name="state" required defaultValue="" {...aria('state')}>
            <option value="">Select state</option>
            {US_STATES.map((s) => <option key={s}>{s}</option>)}
          </select>{err('state')}
        </div>
        <div className="f">
          <label htmlFor="f-loc">Number of locations</label>
          <select id="f-loc" name="locations" defaultValue=""><option value="">Select</option>{LOCATION_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select>
        </div>
        <div className="f">
          <label htmlFor="f-time">Preferred contact time</label>
          <select id="f-time" name="contact_time" defaultValue=""><option value="">Any time</option>{CONTACT_TIMES.map((o) => <option key={o}>{o}</option>)}</select>
        </div>
        <fieldset className={f('services', 'full')} aria-describedby="f-services-err">
          <legend>Services interested in <span className="req" aria-hidden="true">*</span></legend>
          <div className="checks">
            {SERVICE_OPTIONS.map((o) => (
              <label key={o.value} className="chip-check"><input type="checkbox" name="services" value={o.value} /><span>{o.label}</span></label>
            ))}
          </div>
          {err('services')}
        </fieldset>
        <div className="full f">
          <label htmlFor="f-msg">Anything else we should know?</label>
          <textarea id="f-msg" name="message" maxLength={1500} placeholder="Service area, goals, current referral sources. No patient information." />
        </div>
        <div className="hp" aria-hidden="true">
          <label htmlFor="f-web">Website</label>
          <input id="f-web" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <div className={f('contact_consent', 'full')}>
          <label className="check">
            <input type="checkbox" id="f-consent" name="contact_consent" value="yes" required {...aria('contact_consent')} />
            <span>{CONSENT_TEXT} See our <a href={SITE.privacyUrl} target="_blank" rel="noopener">Privacy Policy</a>. <span className="req" aria-hidden="true">*</span></span>
          </label>
          {err('contact_consent')}
        </div>
      </div>

      <button className="btn btn--signal" type="submit" disabled={status.kind === 'sending'}>
        {status.kind === 'sending' ? 'Sending…' : 'Book My Free Growth Consultation'}
      </button>
      <div className={`form-status${status.kind === 'ok' ? ' is-ok' : status.kind === 'err' ? ' is-err' : ''}`} role="status" aria-live="polite">
        {status.kind === 'ok' && status.msg}
        {status.kind === 'err' && (status.msg ?? <>Sorry, something went wrong. Please call <a href={SITE.salesPhoneHref}>{SITE.salesPhone}</a> or email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</>)}
      </div>
    </form>
  );
}
