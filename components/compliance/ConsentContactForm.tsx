"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { ROUTES } from "@/config/company";
import { CONSENT_TEXT } from "@/lib/consent-text";
import styles from "./compliance.module.css";

/**
 * Drop-in replacement for the "Get in Touch" form on /contact and /hire.
 *
 *   <ConsentContactForm />                 // standard contact form
 *   <ConsentContactForm variant="call" />  // "Request a call" — phone required, call consent shown first
 *
 * 10DLC rules baked in:
 *  - SMS / call / email boxes are UNCHECKED by default and OPTIONAL.
 *  - Form submits without any box checked.
 *  - Phone becomes required only if the SMS or call box is checked.
 *  - Full disclosure text is visible next to each box (not hidden behind a link).
 *  - Privacy / Terms / SMS Terms links sit directly under the boxes.
 */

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

// Strong signals of PHI. We stop the submission and ask the user to remove it.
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
  variant?: "contact" | "call";
  /** Optional label for where the form sits, e.g. "hire-page". Stored with the lead. */
  source?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [smsConsent, setSms] = useState(false);
  const [callConsent, setCall] = useState(false);
  const [emailConsent, setEmail] = useState(false);
  const [message, setMessage] = useState("");

  const phoneRequired = variant === "call" || smsConsent || callConsent;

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
      role: String(fd.get("role") || "").trim(),
      interest: String(fd.get("interest") || ""),
      message: message.trim(),
      website: String(fd.get("website") || ""), // honeypot
      consent: { sms: smsConsent, calls: callConsent, email: emailConsent },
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
        <strong>Thank you.</strong> We received your message and will respond within one business day.
        {smsConsent ? " You will receive a text confirming your subscription; reply STOP at any time to opt out." : ""}
      </div>
    );
  }

  const legalLinks = (
    <>
      <Link href={ROUTES.privacy}>Privacy Policy</Link>, <Link href={ROUTES.terms}>Terms of Service</Link> and{" "}
      <Link href={ROUTES.sms}>SMS Terms</Link>
    </>
  );

  const smsBox = (
    <label className={styles.consentBox} key="sms">
      <input
        type="checkbox"
        name="smsConsent"
        checked={smsConsent}
        onChange={(e) => setSms(e.target.checked)}
      />
      <span>
        {CONSENT_TEXT.sms} See our {legalLinks}.
      </span>
    </label>
  );

  const callBox = (
    <label className={styles.consentBox} key="call">
      <input
        type="checkbox"
        name="callConsent"
        checked={callConsent}
        onChange={(e) => setCall(e.target.checked)}
      />
      <span>
        {CONSENT_TEXT.calls} See our <Link href={ROUTES.communications}>Communications Policy</Link>.
      </span>
    </label>
  );

  const emailBox = (
    <label className={styles.consentBox} key="email">
      <input
        type="checkbox"
        name="emailConsent"
        checked={emailConsent}
        onChange={(e) => setEmail(e.target.checked)}
      />
      <span>{CONSENT_TEXT.email}</span>
    </label>
  );

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate={false}>
      <div className={styles.row2}>
        <div className={styles.field}>
          <label htmlFor="hbs-name">
            Full name <span className={styles.req}>*</span>
          </label>
          <input id="hbs-name" name="fullName" required autoComplete="name" maxLength={120} />
        </div>
        <div className={styles.field}>
          <label htmlFor="hbs-email">
            Work email <span className={styles.req}>*</span>
          </label>
          <input id="hbs-email" name="email" type="email" required autoComplete="email" maxLength={160} />
        </div>
      </div>

      <div className={styles.row2}>
        <div className={styles.field}>
          <label htmlFor="hbs-phone">
            Mobile phone {phoneRequired ? <span className={styles.req}>*</span> : <span>(optional)</span>}
          </label>
          <input
            id="hbs-phone"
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
          <label htmlFor="hbs-company">Practice / company name</label>
          <input id="hbs-company" name="company" autoComplete="organization" maxLength={160} />
        </div>
      </div>

      <div className={styles.row2}>
        <div className={styles.field}>
          <label htmlFor="hbs-role">Your role</label>
          <input id="hbs-role" name="role" autoComplete="organization-title" maxLength={100} placeholder="e.g. Practice manager" />
        </div>
        <div className={styles.field}>
          <label htmlFor="hbs-interest">I&apos;m interested in</label>
          <select id="hbs-interest" name="interest" defaultValue="">
            <option value="">Select…</option>
            {INTERESTS.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="hbs-message">
          How can we help? <span className={styles.req}>*</span>
        </label>
        <textarea
          id="hbs-message"
          name="message"
          required
          maxLength={3000}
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
        <label htmlFor="hbs-website">Website</label>
        <input id="hbs-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {variant === "call" ? [callBox, smsBox, emailBox] : [smsBox, callBox, emailBox]}

      <p className={styles.submitNote}>
        By clicking &quot;{variant === "call" ? "Request a Call" : "Send Message"}&quot;, you agree to our{" "}
        <Link href={ROUTES.terms}>Terms of Service</Link> and acknowledge our{" "}
        <Link href={ROUTES.privacy}>Privacy Policy</Link>. We will reply to your inquiry by email or by phone.
        Checking a box above is not required.
      </p>

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" className={styles.submit} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : variant === "call" ? "Request a Call" : "Send Message"}
      </button>
    </form>
  );
}
