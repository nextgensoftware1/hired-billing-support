"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  company,
  cta,
  dentalServices,
  mainNav,
  medicalOrganizations,
  medicalPracticeTypes,
  medicalRoles,
  medicalSpecialties,
  practiceLinks,
} from "@/lib/site";

/**
 * Top menu: Dental and Medical have mega-dropdowns.
 * Every dropdown link is rendered in the server HTML (hidden with CSS until
 * opened), so search engines can read and follow all of them.
 */
type MenuId = "dental" | "medical";

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState<MenuId | null>(null);
  const navRef = useRef<HTMLUListElement>(null);

  // Close menus when the page changes
  useEffect(() => {
    setMobileOpen(false);
    setOpen(null);
  }, [pathname]);

  // Esc closes the dropdown; a click outside the menu closes it too
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const inSection = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const current = (href: string) => (pathname === href ? "page" : undefined);

  const panels: Record<MenuId, React.ReactNode> = {
    dental: (
      <div className="mega__panel">
        <div className="mega__col">
          <p className="mega__title">What we take over</p>
          <ul className="mega__list">
            {dentalServices.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="mega__service" aria-current={current(s.href)}>
                  <strong>{s.name}</strong>
                  <span>{s.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mega__col mega__col--types">
          <p className="mega__title">Practices like yours</p>
          <ul className="mega__list">
            {practiceLinks.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="mega__type" aria-current={current(p.href)}>{p.name}</Link>
              </li>
            ))}
          </ul>
          <Link href="/dental" className="mega__all">See the Dental overview</Link>
        </div>
        <div className="mega__feature">
          <Link href={cta.ruthVideo} className="ruth__thumb" aria-label="Watch Dr. Ruth's video" style={{ flex: "none" }}>
            <span className="ruth__play" style={{ width: 52, height: 52 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#0A1628" /></svg>
            </span>
          </Link>
          <p>“The support they gave me is priceless.”</p>
          <small>Dr. Ruth Parkin-Edwin, DMD, MS</small>
          <Link href={cta.ruthVideo} className="btn btn--primary" style={{ textAlign: "center", padding: "11px 16px", fontSize: 14 }}>
            Watch her story
          </Link>
        </div>
      </div>
    ),
    medical: (
      <div className="mega__panel mega__panel--medical">
        <div className="mega__col mega__col--roles">
          <p className="mega__title">The roles our team fills</p>
          <ul className="mega__roles">
            {medicalRoles.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="mega__role" aria-current={current(r.href)}>
                  <strong>{r.role}</strong>
                  <span className="mega__role-service">{r.service}</span>
                  <span className="mega__role-blurb">{r.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mega__col mega__col--types">
          <p className="mega__title">Specialties</p>
          <ul className="mega__list">
            {medicalSpecialties.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="mega__type" aria-current={current(p.href)}>{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mega__col mega__col--types">
          <p className="mega__title">Practices</p>
          <ul className="mega__list">
            {medicalPracticeTypes.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="mega__type" aria-current={current(p.href)}>{p.name}</Link>
              </li>
            ))}
          </ul>
          <p className="mega__title mega__title--gap">Organizations</p>
          <ul className="mega__list">
            {medicalOrganizations.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="mega__type" aria-current={current(p.href)}>{p.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="mega__feature mega__feature--numbers">
          <p className="mega__big">+27%</p>
          <small>average monthly collections for HBS medical clients</small>
          <p className="mega__big">47 → 22</p>
          <small>days in AR, on average</small>
          <Link href="/medical" className="btn btn--primary" style={{ textAlign: "center", padding: "11px 16px", fontSize: 14 }}>
            See the Medical overview
          </Link>
        </div>
      </div>
    ),
  };

  return (
    <>
      <div className="utility">
        <div className="wrap">
          <span>Billing, front-desk and growth support for dental and medical practices</span>
          <span>
            Sales: <a href={`tel:${company.salesPhone.replace(/\s/g, "")}`} style={{ color: "inherit" }}>{company.salesPhone}</a> ·{" "}
            <a href={`mailto:${company.email}`} style={{ color: "inherit" }}>{company.email}</a>
          </span>
        </div>
      </div>
      <header className={`header${mobileOpen ? " header--open" : ""}`}>
        <div className="wrap header__bar">
          <Link href="/" className="logo">
            <img src="/logo.png" alt="Hired Billing Support" width={180} height={90} style={{ width: 154, height: "auto", objectFit: "contain" }} />
          </Link>

          <button
            type="button"
            className="burger"
            aria-expanded={mobileOpen}
            aria-controls="main-nav"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>

          <nav id="main-nav" className="nav" aria-label="Main">
            <ul className="nav__list" ref={navRef}>
              {mainNav.map((item) =>
                "menu" in item && item.menu ? (
                  <li key={item.name} className={`nav__item${open === item.menu ? " nav__item--open" : ""}`}>
                    <span style={{ display: "inline-flex", alignItems: "center" }}>
                      <Link href={item.href} className="nav__link" aria-current={inSection(item.href) ? "true" : undefined}>
                        {item.name}
                      </Link>
                      <button
                        type="button"
                        className="nav__toggle"
                        aria-expanded={open === item.menu}
                        aria-controls={`${item.menu}-menu`}
                        aria-label={`Show ${item.name.toLowerCase()} pages`}
                        onClick={() => setOpen((o) => (o === item.menu ? null : item.menu))}
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
                        </svg>
                      </button>
                    </span>
                    <div className="mega" id={`${item.menu}-menu`}>
                      {panels[item.menu]}
                    </div>
                  </li>
                ) : (
                  <li key={item.name} className="nav__item">
                    <Link href={item.href} className="nav__link" aria-current={inSection(item.href) ? "true" : undefined}>
                      {item.name}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <Link href={cta.audit.href} className="btn btn--primary header__cta">{cta.audit.label}</Link>
        </div>
      </header>
    </>
  );
}
