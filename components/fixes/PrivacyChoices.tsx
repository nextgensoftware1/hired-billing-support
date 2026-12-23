import Link from "next/link";

/**
 * Fix: "Your Privacy Choices" in the footer had no link.
 * 1. Footer: replace the dead text with <PrivacyChoicesLink />.
 * 2. Privacy Policy page: add <YourChoicesSection /> (or give your existing choices
 *    section id="your-choices") so the link lands on it.
 */
export function PrivacyChoicesLink() {
  return <Link href="/privacy-policy#your-choices">Your Privacy Choices</Link>;
}

export function YourChoicesSection({ email = "hello@hiredbillingsupport.com" }: { email?: string }) {
  return (
    <section id="your-choices" style={{ scrollMarginTop: 110 }}>
      <h2>Your privacy choices</h2>
      <p>
        You can ask us to access, correct or delete the personal information we hold about you, or to stop using it for
        marketing. Email <a href={`mailto:${email}`}>{email}</a> with the subject &ldquo;Privacy request&rdquo;. We reply within 30 days.
      </p>
      <p>
        To stop text messages, reply STOP to any message. To stop marketing emails, use the unsubscribe link in the email.
      </p>
    </section>
  );
}
