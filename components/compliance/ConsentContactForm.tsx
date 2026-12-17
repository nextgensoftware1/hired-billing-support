"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { ROUTES } from "@/config/company";
import { CONSENT_TEXT, submitText } from "@/lib/consent-text";
import styles from "./compliance.module.css";

/**
 * Lead form used on every CTA page.
 *
 *   <ConsentContactForm />                      // Contact
 *   <ConsentContactForm variant="partnership" /> // Explore Partnership (/hire)
 *   <ConsentContactForm variant="audit" />       // Free Audit
 *   <ConsentContactForm variant="call" />        // Request a Call — phone required + call consent box
 *
 * 10DLC rules baked in:
 *  - Checkboxes are UNCHECKED by default and OPTIONAL; the form submits without them.
 *  - Phone becomes required only when a consent box is checked (or on the call form).
 *  - Full disclosure text sits next to each box, with Privacy / Terms / SMS Terms links.
 */

export type FormVariant = "contact" | "partnership" | "audit" | "call";

const INTERESTS = [
  "Medical billing & RCM",
  "Dental billing & claims",
  "Coding & audits",
  "AR & denial management",
  "Credentialing & payer enrollment",
  "Eligibility & prior authorization",
  "Front desk / virtual assistant",
  "MIPS reporting",
  "Free audit",
  "Other",
];

const VARIANT: Record<
  FormVariant,
  { button: string; messageLabel: string; placeholder: string; defaultInterest: string; success: string }
> = {
  contact: {
    button: "Send Message",
    messageLabel: "How can we help?",
    placeholder: "Tell us a little about your practice and what you need.",
    defaultInterest: "",
    success: "We received your message and will respond within one business day.",
  },
  partnership: {
    button: "Request a Consultation",
    messageLabel: "What would you like us to take on?",
    placeholder: "e.g. Full RCM for a 4-provider orthopedic group; AR over 90 days is growing.",
    defaultInterest: "",
    success: "Thank you. A member of our team will contact you within one business day to schedule your consultation.",
  },
  audit: {
    button: "Request My Free Audit",
    messageLabel: "What should the review focus on?",
    placeholder: "e.g. Rising denials from one payer, slow AR, credentialing delays. Please don't include patient details.",
    defaultInterest: "Free audit",
    success: "Thank you. We will contact you within one business day to schedule your workflow review.",
  },
  call: {
    button: "Request a Call",
    messageLabel: "What would you like to discuss?",
    placeholder: "A sentence or two is enough.",
    defaultInterest: "",
    success: "Thank you. We will call you during business hours at the number you provided.",
  },
};

const PHI_PATTERNS: { re: RegExp; label: string }[] = [
  { re: /\b\d{3}-\d{2}-\d{4}\b/, label: "a Social Security number" },
  { re: /\b(dob|d\.o\.b\.|date of birth)\b/i, label: "a date of birth" },
  { re: /\b(mrn|medical record (number|no\.?|#))\b/i, label: "a medical record number" },
  { re: /\b(member|subscriber|policy)\s*(id|#|number)\s*[:#]?\s*[a-z0-9]{6,}/i, label: "an insurance ID" },
  { re: /\bpatient(?:'s)? name\s*[:\-]/i, label: "a patient name" },
];

type Status = "idle" | "sending" | "sent" | "error";

export default function ConsentContactForm({
  variant = "contact",
  source,
}: {
  variant?: FormVariant;
  /** Optional label for where the form sits, e.g. "hire-page". Stored with the lead. */
  source?: string;
}) {
  const v = VARIANT[variant];
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [smsConsent, setSms] = useState(false);
  const [callConsent, setCall] = useState(false);
  const [message, setMessage] = useState("");

  const isCall = variant === "call";
  const phoneRequired = isCall || smsConsent || callConsent;
  const phiHit = useMemo(() => PHI_PATTERNS.find((p) => p.re.test(message)), [message]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (phiHit) {
      setError(`Your message appears to include ${phiHit.label}. Please remove patient information before sending.`);
      return;
    }
    const fd = new FormData(e.currentTarget);
    const payload = {
      fullName: String(fd.get("fullName") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      company: String(fd.get("company") || "").trim(),
      interest: String(fd.get("interest") || ""),
      bestTime: String(fd.get("bestTime") || ""),
      message: message.trim(),
      website: String(fd.get("website") || ""), // honeypot
      consent: { sms: smsConsent, calls: isCall ? callConsent : false },
      buttonLabel: v.button,
      variant,
      source: source || null,
      pageUrl: typeof window !== "undefined" ? window.location.href : "",
    };

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className={styles.success} role="status">
        <strong>Thank you.</strong> {v.success}
        {smsConsent ? " You will receive a text confirming your subscription; reply STOP at any time to opt out." : ""}
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.row2}>
        <div className={styles.field}>
          <label htmlFor={`hbs-name-${variant}`}>
            Full name <span className={styles.req}>*</span>
          </label>
          <input id={`hbs-name-${variant}`} name="fullName" required autoComplete="name" maxLength={120} />
        </div>
        <div className={styles.field}>
          <label htmlFor={`hbs-email-${variant}`}>
            Work email <span className={styles.req}>*</span>
          </label>
          <input id={`hbs-email-${variant}`} name="email" type="email" required autoComplete="email" maxLength={160} />
        </div>
      </div>

      <div className={styles.row2}>
        <div className={styles.field}>
          <label htmlFor={`hbs-phone-${variant}`}>
            {isCall ? "Phone number" : "Mobile phone"}{" "}
            {phoneRequired ? <span className={styles.req}>*</span> : <span className={styles.opt}>(optional)</span>}
          </label>
          <input
            id={`hbs-phone-${variant}`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required={phoneRequired}
            maxLength={20}
            placeholder="(555) 555-5555"
          />
        </div>
        <div className={styles.field}>
          <label htmlFor={`hbs-company-${variant}`}>Practice / company name</label>
          <input id={`hbs-company-${variant}`} name="company" autoComplete="organization" maxLength={160} />
        </div>
      </div>

      {isCall ? (
        <div className={styles.field}>
          <label htmlFor="hbs-besttime">Best time to call</label>
          <select id="hbs-besttime" name="bestTime" defaultValue="">
            <option value="">Any time during business hours</option>
            <option>Morning (9 a.m. – 12 p.m. ET)</option>
            <option>Afternoon (12 – 3 p.m. ET)</option>
            <option>Late afternoon (3 – 6 p.m. ET)</option>
          </select>
        </div>
      ) : (
        <div className={styles.field}>
          <label htmlFor={`hbs-interest-${variant}`}>I&apos;m interested in</label>
          <select id={`hbs-interest-${variant}`} name="interest" defaultValue={v.defaultInterest}>
            <option value="">Select a service (optional)</option>
            {INTERESTS.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className={styles.field}>
        <label htmlFor={`hbs-message-${variant}`}>
          {v.messageLabel} <span className={styles.req}>*</span>
        </label>
        <textarea
          id={`hbs-message-${variant}`}
          name="message"
          required
          maxLength={3000}
          placeholder={v.placeholder}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <p className={styles.phiNotice}>{CONSENT_TEXT.phiNotice}</p>
      {phiHit ? (
        <p className={styles.phiWarn} role="alert">
          It looks like your message includes {phiHit.label}. Please remove it before sending.
        </p>
      ) : null}

      {/* Honeypot — leave empty. Bots fill it. */}
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor={`hbs-website-${variant}`}>Website</label>
        <input id={`hbs-website-${variant}`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {isCall ? (
        <label className={styles.consentBox}>
          <input type="checkbox" name="callConsent" checked={callConsent} onChange={(e) => setCall(e.target.checked)} />
          <span>
            {CONSENT_TEXT.calls} See our <Link href={ROUTES.communications}>Communications Policy</Link>.
          </span>
        </label>
      ) : null}

      <label className={styles.consentBox}>
        <input type="checkbox" name="smsConsent" checked={smsConsent} onChange={(e) => setSms(e.target.checked)} />
        <span>
          {CONSENT_TEXT.sms} See our <Link href={ROUTES.privacy}>Privacy Policy</Link>,{" "}
          <Link href={ROUTES.terms}>Terms of Service</Link> and <Link href={ROUTES.sms}>SMS Terms</Link>.
        </span>
      </label>

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      <p className={styles.submitNote}>
        By clicking &quot;{v.button}&quot;, you agree to our <Link href={ROUTES.terms}>Terms of Service</Link> and
        acknowledge our <Link href={ROUTES.privacy}>Privacy Policy</Link>. We may also send occasional email
        updates; you can unsubscribe at any time. Checking a box above is not required.
      </p>

      <button type="submit" className={styles.submit} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : v.button}
      </button>
    </form>
  );
}
