import Link from "next/link";
import { company, companyLinks, dentalServices, medicalOrganizations, medicalPracticeTypes, medicalRoles, medicalSpecialties, practiceLinks } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div style={{ flex: "1 1 260px" }}>
          <img src="/logo.png" alt="Hired Billing Support" width={180} height={90} style={{ width: 170, height: "auto", objectFit: "contain", marginBottom: 12 }} />
          <address>
            {company.address.street}, {company.address.city}, {company.address.region} {company.address.postal}
            <br />
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </address>
        </div>
        <nav aria-label="Dental services">
          <h2>Dental services</h2>
          <ul>
            {dentalServices.map((s) => (
              <li key={s.href}><Link href={s.href}>{s.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Practices like yours">
          <h2>Practices like yours</h2>
          <ul>
            {practiceLinks.map((p) => (
              <li key={p.href}><Link href={p.href}>{p.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Medical services">
          <h2>Medical services</h2>
          <ul>
            {medicalRoles.map((r) => (
              <li key={r.href}><Link href={r.href}>{r.service}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Medical specialties and practices">
          <h2>Medical: who we serve</h2>
          <ul>
            {[...medicalSpecialties, ...medicalPracticeTypes, ...medicalOrganizations].map((p) => (
              <li key={p.href}><Link href={p.href}>{p.name}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/practice-growth">Practice Growth</Link></li>
            <li><Link href="/case-study">Success stories</Link></li>
            {companyLinks.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.name}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
