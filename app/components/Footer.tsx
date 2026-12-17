
'use client';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        {/* Main Grid */}
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <Link href="/" aria-label="Hired Billing Support - Home">
              <Image
                src="/footer.png"
                alt="Hired Billing Support"
                width={200}
                height={70}
                priority={false}
                style={{ width: 'auto', height: 'auto' }}
              />
            </Link>
            <p className="footer-tagline">
              Operational infrastructure for modern healthcare. Remote teams, RCM, AR recovery,
              and AI-assisted workflows — built for providers who want to grow without the overhead.
            </p>
            <div className="footer-social">
              <a
                href="https://linkedin.com/company/hiredbillingsupport"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/hiredbillingsupport"
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898v-2.891h2.54V9.797c0-2.507 1.493-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.891h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/hiredbillingsupport"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5zm5.25-2.75a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Medical services */}
          <div className="footer-col">
            <h6>Medical Services</h6>
            <ul>
              <li><Link href="/medical">Medical overview</Link></li>
              <li><Link href="/medical/billing-rcm">Billing &amp; RCM</Link></li>
              <li><Link href="/medical/coding-audits">Coding &amp; Audits</Link></li>
              <li><Link href="/medical/ar-denial-management">AR &amp; Denials</Link></li>
              <li><Link href="/medical/credentialing">Credentialing</Link></li>
              <li><Link href="/medical/prior-authorization">Prior Authorization &amp; Eligibility</Link></li>
              <li><Link href="/medical/mips">MIPS Reporting</Link></li>
              <li><Link href="/medical/virtual-medical-assistants">Virtual Medical Assistants</Link></li>
            </ul>
          </div>

          {/* Medical specialties and smaller practices */}
          <div className="footer-col">
            <h6>Specialties &amp; Small Practices</h6>
            <ul>
              <li><Link href="/medical/psychiatry">Psychiatry &amp; Behavioral Health</Link></li>
              <li><Link href="/medical/orthopedics">Orthopedics</Link></li>
              <li><Link href="/medical/cardiology">Cardiology</Link></li>
              <li><Link href="/medical/ob-gyn">OB/GYN</Link></li>
              <li><Link href="/medical/endocrinology">Endocrinology</Link></li>
              <li><Link href="/medical/neurology">Neurology</Link></li>
              <li><Link href="/medical/new-practices">New Practices</Link></li>
              <li><Link href="/medical/small-practices">Small Practices</Link></li>
            </ul>
          </div>

          {/* Medical groups and organizations */}
          <div className="footer-col">
            <h6>Groups &amp; Organizations</h6>
            <ul>
              <li><Link href="/medical/medical-groups">Medical Groups</Link></li>
              <li><Link href="/medical/fqhc">FQHCs &amp; Health Centers</Link></li>
              <li><Link href="/medical/article-28-facilities">Article 28 Facilities</Link></li>
              <li><Link href="/medical/mso-and-billing-companies">MSOs &amp; Billing Companies</Link></li>
              <li><Link href="/medical/care-coordination">Care Coordination Teams</Link></li>
              <li><Link href="/medical/labs-and-imaging">Labs &amp; Imaging Centers</Link></li>
              <li><Link href="/medical/payers">Health Plans &amp; Payers</Link></li>
            </ul>
          </div>

          {/* Company and resources */}
          <div className="footer-col">
            <h6>Company &amp; Resources</h6>
            <ul>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/case-study">Success Stories</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/CostROIcalculator">Cost &amp; ROI Calculator</Link></li>
              <li><Link href="/practice-growth">Practice Growth</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Trust */}
          <div className="footer-col">
            <h6>Trust & Compliance</h6>
            <ul>
              {/* <li><Link href="/security">Security</Link></li>
              <li><Link href="/hipaa">HIPAA Compliance</Link></li>
              <li><Link href="/baa">BAA Agreement</Link></li> */}
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service">Terms of Service</Link></li>
              <li><Link href="/sms-terms-and-conditions">SMS Terms &amp; Conditions</Link></li>
              <li><Link href="/communications-policy">Communications Policy</Link></li>
              <li><Link href="/cookie-policy">Cookie Policy</Link></li>
              <li><Link href="/hipaa-security">HIPAA &amp; Data Security</Link></li>
              <li><Link href="/accessibility">Accessibility</Link></li>
              <li><button type="button" onClick={() => window.dispatchEvent(new Event("hbs:open-privacy-choices"))}>Your Privacy Choices</button></li>
              <li><Link href="/medical/mips">Compliance &amp; MIPS Reporting</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h6>Contact</h6>
            <ul className="footer-contact-list">
              <li>
                <strong>Mailing Address</strong>
                <address>30 Bridge Road, Nanuet, NY 10954, United States</address>
              </li>
              <li>
                <strong>Customer Support</strong>
                <a href="tel:+16072601528">+1 607 260 1528</a>
              </li>
              <li>
                <strong>Sales</strong>
                <a href="tel:+16072922092">+1 607 292 2092</a>
              </li>
              <li>
                <strong>Billing</strong>
                <a href="tel:+16073276171">+1 607 327 6171</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            © {currentYear} Hired Billing Support. All rights reserved.
          </div>
         
          <div className="footer-legal">
            <Link href="https://hiredbillingsupport.com" target="_blank" rel="noopener noreferrer">
              hiredbillingsupport.com
            </Link>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </footer>
  );
}