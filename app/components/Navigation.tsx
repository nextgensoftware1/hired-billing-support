// app/components/Navigation.tsx
'use client';

import Link from 'next/link';
import './dental-dropdown.css';
import { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { House, ChevronDown, Search, Lock } from "lucide-react";

const phoneRingingStyles = `
  @keyframes phoneRinging {
    0% {
      transform: rotate(0deg);
    }
    10% {
      transform: rotate(-15deg);
    }
    20% {
      transform: rotate(15deg);
    }
    30% {
      transform: rotate(-15deg);
    }
    40% {
      transform: rotate(15deg);
    }
    50% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }
  
  .phone-icon-ringing {
    transform-origin: center;
    animation: phoneRinging 0.6s ease-in-out infinite;
  }
`;

type TrustBadgesSectionProps = {
  onClick: () => void;
};

function TrustBadgesSection({ onClick }: TrustBadgesSectionProps) {
  return (
    <div className="dropdown-trust-badges" aria-label="Trust badges">
      <button
        type="button"
        className="dropdown-trust-badge"
        aria-label="HIPAA Compliant"
        onClick={onClick}
      >
        <span className="dropdown-trust-badge-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 3 5 6v5c0 4.2 2.7 7.8 7 10 4.3-2.2 7-5.8 7-10V6l-7-3Z" />
            <path d="m9.5 12 1.7 1.7 3.3-3.4" />
          </svg>
        </span>
        <span className="dropdown-trust-badge-label">HIPAA Compliant</span>
      </button>
      <button
        type="button"
        className="dropdown-trust-badge"
        aria-label="SOC 2 Aligned"
        onClick={onClick}
      >
        <span className="dropdown-trust-badge-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 3 5 6v5c0 4.2 2.7 7.8 7 10 4.3-2.2 7-5.8 7-10V6l-7-3Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        </span>
        <span className="dropdown-trust-badge-label">SOC 2 Aligned</span>
      </button>
    </div>
  );
}

export default function Navigation() {
  const router = useRouter();
  const pathname = usePathname();
  const isDentalRoute = pathname === '/dental' || pathname?.startsWith('/dental/') === true;
  const isHomeRoute = pathname === '/';
  const navRef = useRef<HTMLElement | null>(null);
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [mobileOpenSection, setMobileOpenSection] = useState<string | null>(null);
  const [mobileOpenSubsection, setMobileOpenSubsection] = useState<string | null>(null);
  const [mobileSearchQuery, setMobileSearchQuery] = useState('');
  // MOBILE-ONLY: add a simple search toggle state for the mobile header.
  const [searchOpen, setSearchOpen] = useState(false);
  // MOBILE-ONLY: track viewport width so the mega-menu content can stay fully mounted on desktop but only render on mobile when explicitly active.
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);

  if (previousPathname !== pathname) {
    setPreviousPathname(pathname);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    setExpandedIndex(null);
    setMobileOpenSection(null);
    setMobileOpenSubsection(null);
    setMobileSearchQuery('');
    setSearchOpen(false);
  }

  // Inject phone ringing animation styles
  useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.textContent = phoneRingingStyles;
    document.head.appendChild(styleElement);
    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  // MOBILE-ONLY: detect the mobile breakpoint so desktop hover behavior stays untouched.
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const updateViewport = () => setIsMobileViewport(mediaQuery.matches);

    updateViewport();
    mediaQuery.addEventListener('change', updateViewport);

    return () => {
      mediaQuery.removeEventListener('change', updateViewport);
    };
  }, []);

  const menuItems = [
    {
      title: 'SELLING YOUR PRACTICE',
      subpages: [
        { name: 'Why Heartland', href: '/why-heartland' },
        { name: 'How It Works', href: '/how-it-works' },
        { name: 'Path to Long-Term Wealth', href: '/path-to-wealth' },
      ],
    },
    {
      title: 'SUPPORT MODEL',
      subpages: [
        { name: 'Support Services', href: '/support-services' },
        { name: 'Trusted Partners', href: '/trusted-partners' },
      ],
    },
    {
      title: 'ABOUT',
      subpages: [
        { name: 'About Us', href: '/about' },
        { name: 'Giving Back', href: '/giving-back' },
      ],
    },
    {
      title: 'RESOURCES',
      subpages: [
        { name: 'Masters & Mentors', href: '/masters-mentors' },
        { name: 'Continuing Education', href: '/ce' },
      ],
    },
    {
      title: 'CAREERS',
      href: '/careers',
      subpages: [],
    },
  ];

  // MOBILE-ONLY: keep the mobile accordion and mega-menu sections in a single shared open state.
  const toggleAccordion = (index: number) => {
    console.log('toggleAccordion', { index, expandedIndex });
    setActiveDropdown(null);
    setExpandedIndex((current) => (current === index ? null : index));
    if (mobileMenuOpen) {
      setSearchOpen(false);
    }
  };

  // Handle scroll effect (client-side only)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const mobileNavigationSections = [
    {
      key: 'dental',
      label: 'Dental',
      groups: [
        {
          id: 'dental-services',
          title: 'Dental Services',
          links: [
            { label: 'All Dental Services', href: '/dental' },
            { label: 'Insurance Verification', href: '/dental/insurance-verification' },
            { label: 'Dental Billing & Claims', href: '/dental/billing' },
            { label: 'AR & Denial Recovery', href: '/dental/ar-denial-management' },
            { label: 'PPO Fee Schedule Review', href: '/dental/ppo-fee-schedule-review' },
            { label: 'Calls & Front Desk Support', href: '/dental/front-desk-support' },
            { label: 'Treatment Plan Follow-Up', href: '/dental/treatment-plan-follow-up' },
          ],
        },
        {
          id: 'dental-practice-types',
          title: 'Practice Types',
          links: [
            { label: 'Solo & Family Practices', href: '/dental/general-family' },
            { label: 'Orthodontics', href: '/dental/orthodontics' },
            { label: 'Oral Surgery & Periodontics', href: '/dental/oral-surgery-periodontics' },
            { label: 'Multi-location / DSO', href: '/dental/dso' },
            { label: 'Pediatric Dentistry', href: '/dental/pediatric' },
          ],
        },
      ],
    },
    {
      key: 'solutions',
      label: 'Solutions',
      groups: [
        {
          id: 'billing-services',
          title: 'Billing Services',
          links: [
            { label: 'Revenue Cycle Management', href: '/solutions/rcm-management' },
            { label: 'Medical Billing & RCM', href: '/solutions/medical-billing-rcm' },
            { label: 'AR Management', href: '/solutions/ar-management' },
            { label: 'Denial Management & Appeals', href: '/solutions/ar-denial-fixation' },
            { label: 'Old & Aging AR Recovery', href: '/solutions/old-aging-ar' },
          ],
        },
        {
          id: 'coding-compliance',
          title: 'Coding & Compliance',
          links: [
            { label: 'Medical Coding', href: '/solutions/medical-coding' },
            { label: 'Medical Auditing', href: '/solutions/medical-auditing' },
            { label: 'Compliance & Reporting', href: '/solutions/compliance-reporting' },
            { label: 'Quality Assurance', href: '/solutions/quality-assurance' },
          ],
        },
        {
          id: 'practice-management',
          title: 'Practice Management',
          links: [
            { label: 'Provider Credentialing', href: '/solutions/provider-credential' },
            { label: 'Payer & Insurer Enrollment', href: '/solutions/payer-insurer-enrollment' },
            { label: 'Practice Launch', href: '/solutions/practice-launch' },
            { label: 'Operations Management', href: '/solutions/operations-management' },
          ],
        },
        {
          id: 'advanced-solutions',
          title: 'Advanced Solutions',
          links: [
            { label: 'Marketing & Patient Engagement', href: '/solutions/marketing-patient-engagement' },
            { label: 'Virtual Healthcare Solutions', href: '/solutions/virtual-healthcare-solutions' },
            { label: 'Analytics & Reporting', href: '/solutions/analytics-reporting' },
          ],
        },
      ],
    },
    {
      key: 'who-we-serve',
      label: 'Who We Serve',
      groups: [
        {
          id: 'provider-organizations',
          title: 'Provider Organizations',
          links: [
            { label: 'Startup Practices', href: '/who-we-serve/start-ups' },
            { label: 'Small Medical Practices', href: '/who-we-serve/small-medical-practices' },
            { label: 'Medium & Large Medical Groups', href: '/who-we-serve/medium-large-medical-practices' },
            { label: 'Enterprise Medical Operations', href: '/who-we-serve/enterprise-medical-operation' },
            { label: 'Federally Qualified Health Centers', href: '/who-we-serve/fqhc' },
            { label: 'Member Centric Care', href: '/who-we-serve/member-centric-care' },
          ],
        },
        // {
        //   id: 'dental-practices',
        //   title: 'Dental Practices',
        //   links: [
        //     { label: 'General Dentistry', href: '/dental' },
        //     { label: 'Cosmetic Dentistry', href: '/dental' },
        //     { label: 'Oral Surgery', href: '/dental' },
        //     { label: 'Dental Implant Practices', href: '/dental' },
        //     { label: 'Multi-location Dental Practices', href: '/dental' },
        //   ],
        // },
        {
          id: 'medical-specialties',
          title: 'Medical Specialties',
          links: [
            { label: 'Psychiatry', href: '/who-we-serve/psychiatry' },
            { label: 'Orthopedic', href: '/who-we-serve/orthopedic' },
            { label: 'Cardiology', href: '/who-we-serve/cardiology' },
            { label: 'OB/GYN', href: '/who-we-serve/obgyn' },
            { label: 'Endocrinology', href: '/who-we-serve/endocrinology' },
            { label: 'Neurology', href: '/who-we-serve/neurology' },
          ],
        },
        {
          id: 'organizations-partners',
          title: 'Organizations & Partners',
          links: [
            { label: 'Medical Payers', href: '/who-we-serve/payers' },
            { label: 'Medical Order Transmission', href: '/who-we-serve/medical-order-transmission' },
            { label: 'Marketing Partners', href: '/who-we-serve/hbs-marketing' },
            { label: 'Developer', href: '/who-we-serve/developer-portal' },
            { label: 'MSO / Payer Partners', href: '/who-we-serve/mso' },
          ],
        },
      ],
    },
    {
      key: 'resources',
      label: 'Resources',
      groups: [
        {
          id: 'calculator-and-cases',
          title: 'Resources',
          links: [
            { label: 'Cost & ROI Calculator', href: '/CostROIcalculator' },
            { label: 'Case Studies', href: '/case-study' },
            { label: 'Blog', href: '/blog' },
          ],
        },
      ],
    },
    {
      key: 'company',
      label: 'Company',
      groups: [
        {
          id: 'about-company',
          title: 'About',
          links: [
            { label: 'About Us', href: '/about' },
            { label: 'Article 28 Facilities', href: '/article-28-facilities' },
          ],
        },
        {
          id: 'consultation-company',
          title: 'Consultation',
          links: [
            { label: 'Explore Partnership', href: '/explore-partnership' },
            { label: 'Find Service', href: '/find-service' },
            { label: 'Contact', href: '/contact' },
            { label: 'Privacy Policy', href: '/privacy-policy' },
          ],
        },
      ],
    },
  ];

  const mobileSearchResults = useMemo(() => {
    const normalizedQuery = mobileSearchQuery.trim().toLowerCase();

    if (!normalizedQuery) {
      return [];
    }

    const directPages = [
      { label: 'Dental', href: '/dental' },
      { label: 'Medical', href: '/medical' },
      { label: 'Enterprise', href: '/enterprise' },
      { label: 'Contact', href: '/contact' },
      { label: 'About Us', href: '/about' },
    ];

    const fromSections = mobileNavigationSections.flatMap((section) =>
      section.groups.flatMap((group) =>
        group.links.map((link) => ({
          label: link.label,
          href: link.href,
        }))
      )
    );

    return [...directPages, ...fromSections].filter((item) =>
      item.label.toLowerCase().includes(normalizedQuery)
    );
  }, [mobileNavigationSections, mobileSearchQuery]);

  const handleMobileSearchChange = (value: string) => {
    setMobileSearchQuery(value);
  };

  // Handle dropdown toggle
  const toggleDropdown = (dropdownName: string) => {
    const nextOpen = activeDropdown === dropdownName ? null : dropdownName;

    if (mobileMenuOpen) {
      setExpandedIndex(null);
      setSearchOpen(false);
      setMobileOpenSection(nextOpen);
      setMobileOpenSubsection(null);
      setActiveDropdown(nextOpen);
      return;
    }

    setActiveDropdown(nextOpen);
  };

  const toggleMobileSubsection = (sectionKey: string, subsectionId: string) => {
    const nextKey = `${sectionKey}-${subsectionId}`;
    setMobileOpenSubsection((current) => (current === nextKey ? null : nextKey));
  };

  // MOBILE-ONLY: keep hover-driven dropdown behavior off touch/mobile devices.
  const isDesktopHoverEnabled = () => {
    if (typeof window === 'undefined') {
      return false;
    }

    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  };

  // Close dropdown on mouse leave
  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  // Close dropdown when a link is clicked
  const handleLinkClick = () => {
    console.log('handleLinkClick', { mobileMenuOpen, expandedIndex });
    closeMobileMenu();
  };

  const handleDentalLinkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.blur();
    if (new URL(event.currentTarget.href).pathname === window.location.pathname) {
      setActiveDropdown(null);
    }
  };

  // Handle mouse enter for dropdown
  const handleMouseEnter = (dropdownName: string) => {
    if (!isDesktopHoverEnabled() || mobileMenuOpen) {
      return;
    }

    setActiveDropdown(dropdownName);
  };

  // Handle mouse leave for dropdown
  const handleMouseLeaveDropdown = () => {
    if (!isDesktopHoverEnabled() || mobileMenuOpen) {
      return;
    }

    setActiveDropdown(null);
  };

  // MOBILE-ONLY: add a simple mobile search toggle that sits beside the hamburger.
  const toggleSearch = (event?: React.MouseEvent<HTMLButtonElement>) => {
    event?.stopPropagation();

    setSearchOpen((current) => {
      const nextOpen = !current;

      if (!nextOpen) {
        setMobileSearchQuery('');
      }

      return nextOpen;
    });
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen((current) => {
      const next = !current;
      console.log('toggleMobileMenu', { current, next, expandedIndex });
      if (!next) {
        setExpandedIndex(null);
        setMobileOpenSection(null);
        setMobileOpenSubsection(null);
        setActiveDropdown(null);
        setSearchOpen(false);
      }
      return next;
    });
  };

  useEffect(() => {
    console.log('mobile menu state', { mobileMenuOpen, expandedIndex, activeDropdown });
  }, [mobileMenuOpen, expandedIndex, activeDropdown]);

  const closeMobileMenu = () => {
    console.log('closeMobileMenu', { mobileMenuOpen, expandedIndex });
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setExpandedIndex(null);
    setMobileOpenSection(null);
    setMobileOpenSubsection(null);
    setMobileSearchQuery('');
    setSearchOpen(false);
  };

  // Close dropdowns and mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (target.closest('.mobile-search-toggle') || target.closest('.mobile-search-field')) {
        return;
      }

      if (!target.closest('.nav-dropdown')) {
        setActiveDropdown(null);
      }

      if (mobileMenuOpen && navRef.current && !navRef.current.contains(target)) {
        closeMobileMenu();
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    const originalHeight = document.body.style.height;
    document.body.style.overflow = 'hidden';
    document.body.style.height = '100%';

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.height = originalHeight;
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    console.log('nav state change', { mobileMenuOpen, expandedIndex, activeDropdown });
    if (!mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMobileMenu();
        return;
      }

      if (event.key === 'Tab') {
        const focusableElements = mobileMenuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        if (!focusableElements || focusableElements.length === 0) {
          event.preventDefault();
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.requestAnimationFrame(() => {
      const firstFocusable = mobileMenuRef.current?.querySelector<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    });

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <nav className={`top ${scrolled ? 'scrolled' : ''}`} id="nav" ref={navRef}>
      {/* Contact Info Section */}
      <div className={`nav-contact-top${isDentalRoute ? ' nav-contact-top--dental' : ''}${isHomeRoute ? ' nav-contact-top--home' : ''}`} style={{ justifyContent: 'space-between' }}>
        <a href="tel:+16072601528" className="contact-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="phone-icon-ringing">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
          <span>+1 607 260 1528</span>
        </a>
        {isDentalRoute && (
          <span className="dental-contact-tagline">
            Billing, insurance and front-desk support for dental practices
          </span>
        )}
        {isHomeRoute && (
          <span className="home-contact-tagline">
            <Lock size={16} aria-hidden="true" />
            <span>HIPAA Compliant · SOC 2 Aligned</span>
          </span>
        )}
        <a
          href="mailto:hello@hiredbillingsupport.com"
          className="contact-item"
          onClick={(event) => {
            event.preventDefault();
            window.open(
              'https://mail.google.com/mail/?view=cm&fs=1&to=hello%40hiredbillingsupport.com',
              '_blank',
              'noopener,noreferrer'
            );
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="2" y="4" width="20" height="16" rx="2"></rect>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
          </svg>
          <span>hello@hiredbillingsupport.com</span>
        </a>
      </div>
      
      
      <div className={`nav-inner${mobileMenuOpen ? ' mobile-open' : ''}`}>
        <div className="nav-left">
          <button
            ref={mobileToggleRef}
            type="button"
            className={`mobile-menu-toggle${mobileMenuOpen ? ' open' : ''}`}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={toggleMobileMenu}
          >
            <span />
            <span />
            <span />
          </button>
          <Link href="/" className="logo" aria-label="Hired Billing Support - Home">
            <img src="/logo.png" alt="HBS - Hired Billing Support" style={{ height: '72px', width: 'auto', maxWidth: '260px', objectFit: 'contain' }} />
          </Link>
          {/* MOBILE-ONLY: add the new search trigger beside the hamburger in the mobile header. */}
          {isMobileViewport && (
            <button
              type="button"
              className="mobile-search-toggle"
              aria-label={searchOpen ? 'Close search' : 'Open search'}
              aria-expanded={searchOpen}
              onClick={(event) => toggleSearch(event)}
            >
              <Search size={18} />
            </button>
          )}
        </div>

        {/* MOBILE-ONLY: render the lightweight search input below the mobile header when opened. */}
        {isMobileViewport && searchOpen && (
          <div
            className="mobile-search-field"
            onClick={(event) => event.stopPropagation()}
          >
            <input
              type="search"
              className="mobile-search-input"
              placeholder="Search pages..."
              aria-label="Search"
              value={mobileSearchQuery}
              onChange={(event) => handleMobileSearchChange(event.target.value)}
              onClick={(event) => event.stopPropagation()}
              onMouseDown={(event) => event.stopPropagation()}
            />
            {mobileSearchQuery.trim() && mobileSearchResults.length > 0 && (
              <div
                className="mobile-search-results"
                onClick={(event) => event.stopPropagation()}
              >
                {mobileSearchResults.map((item) => (
                  <Link key={item.href} href={item.href} onClick={handleLinkClick}>
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}

          <div className="nav-center">
          <div className={`nav-items${mobileMenuOpen ? ' open' : ''}`} id="mobile-navigation" ref={mobileMenuRef}>
              {/* REMOVED (mobile-only): legacy menuItems mapping produced a pill-button list
                 that duplicates navigation. Deleted to keep only the canonical links.
                 The `menuItems` array remains in the file but is no longer rendered
                 inside the mobile menu. */}
              {/* Dental mega-dropdown: visual system follows the supplied Dental SiteHeader reference. */}
              <div className={`nav-dropdown dental-reference-dropdown${activeDropdown === 'dental' ? ' active' : ''}`} onMouseEnter={() => handleMouseEnter('dental')} onMouseLeave={handleMouseLeaveDropdown}>
                {isMobileViewport ? (
                  <button
                    type="button"
                    className="dropdown-toggle nav-link"
                    onClick={() => toggleDropdown('dental')}
                    aria-expanded={activeDropdown === 'dental'}
                  >
                    Dental <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                  </button>
                ) : (
                  <Link
                    href="/dental"
                    className="dropdown-toggle nav-link"
                    onClick={handleDentalLinkClick}
                    aria-expanded={activeDropdown === 'dental'}
                  >
                    Dental <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                  </Link>
                )}
                {(isMobileViewport ? (mobileMenuOpen && activeDropdown === 'dental') : true) && (
                  <div className={`dental-reference-mega${activeDropdown === 'dental' ? ' active' : ''}`}>
                    {isMobileViewport ? (
                      <div className="dental-reference-mobile">
                        {mobileNavigationSections.find((section) => section.key === 'dental')?.groups.map((group) => {
                          const subsectionKey = `dental-${group.id}`;
                          const isGroupOpen = mobileOpenSection === 'dental' && mobileOpenSubsection === subsectionKey;
                          return (
                            <div key={group.id} className="dental-reference-mobile-group">
                              <button
                                type="button"
                                className="dental-reference-mobile-trigger"
                                onClick={() => toggleMobileSubsection('dental', group.id)}
                                aria-expanded={isGroupOpen}
                              >
                                <span>{group.title}</span>
                                <ChevronDown size={16} />
                              </button>
                              <div className={`dental-reference-mobile-links${isGroupOpen ? ' open' : ''}`}>
                                {group.links.map((link) => (
                                  <Link key={link.href} href={link.href} onClick={handleLinkClick}>{link.label}</Link>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="dental-reference-panel">
                        <div className="dental-reference-column dental-reference-services">
                          <p className="dental-reference-title">What we take over</p>
                          <ul className="dental-reference-list">
                            <li><Link href="/dental/insurance-verification" className="dental-reference-service" onClick={handleDentalLinkClick}><strong>Insurance Verification</strong><span>No more hold time before every visit</span></Link></li>
                            <li><Link href="/dental/billing" className="dental-reference-service" onClick={handleDentalLinkClick}><strong>Dental Billing &amp; Claims</strong><span>Clean claims, sent the first time</span></Link></li>
                            <li><Link href="/dental/ar-denial-management" className="dental-reference-service" onClick={handleDentalLinkClick}><strong>AR &amp; Denial Recovery</strong><span>Shrink the 90-day column</span></Link></li>
                            <li><Link href="/dental/ppo-fee-schedule-review" className="dental-reference-service" onClick={handleDentalLinkClick}><strong>PPO Fee Schedule Review</strong><span>Stop writing off what you're owed</span></Link></li>
                            <li><Link href="/dental/front-desk-support" className="dental-reference-service" onClick={handleDentalLinkClick}><strong>Calls &amp; Front Desk Support</strong><span>Overflow, lunch, recall, no-shows</span></Link></li>
                            <li><Link href="/dental/treatment-plan-follow-up" className="dental-reference-service" onClick={handleDentalLinkClick}><strong>Treatment Plan Follow-Up</strong><span>Get unscheduled treatment booked</span></Link></li>
                          </ul>
                        </div>
                        <div className="dental-reference-column dental-reference-types">
                          <p className="dental-reference-title">Practices like yours</p>
                          <ul className="dental-reference-list">
                            <li><Link href="/dental/general-family" className="dental-reference-type" onClick={handleDentalLinkClick}>Solo &amp; Family Practices</Link></li>
                            <li><Link href="/dental/pediatric" className="dental-reference-type" onClick={handleDentalLinkClick}>Pediatric</Link></li>
                            <li><Link href="/dental/orthodontics" className="dental-reference-type" onClick={handleDentalLinkClick}>Orthodontics</Link></li>
                            <li><Link href="/dental/oral-surgery-periodontics" className="dental-reference-type" onClick={handleDentalLinkClick}>Oral Surgery &amp; Periodontics</Link></li>
                            <li><Link href="/dental/dso" className="dental-reference-type" onClick={handleDentalLinkClick}>Multi-location / DSO</Link></li>
                          </ul>
                          <Link href="/dental" className="dental-reference-all" onClick={handleDentalLinkClick}>See the Dental overview →</Link>
                        </div>
                        <div className="dental-reference-feature">
                          <Link href="/dental#dr-ruth" className="dental-reference-video" aria-label="Watch Dr. Ruth's video" onClick={handleDentalLinkClick}>
                            <span className="dental-reference-play" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#0A1628" /></svg></span>
                          </Link>
                          <p>“The support they gave me is priceless.”</p>
                          <small>Dr. Ruth [Last name], DDS</small>
                          <Link href="/dental#dr-ruth" className="dental-reference-cta" onClick={handleDentalLinkClick}>Watch her story</Link>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
              <Link href="/medical" className="nav-plain-link nav-link" onClick={handleLinkClick}>Medical</Link>
              <Link href="/practice-growth" className="nav-plain-link nav-link" onClick={handleLinkClick}>Practice Growth</Link>
              <Link href="/pricing" className="nav-plain-link nav-link" onClick={handleLinkClick}>Pricing</Link>
            {/* Solutions Dropdown */}
            <div className={`nav-dropdown${activeDropdown === 'solutions' ? ' active' : ''}`} onMouseEnter={() => handleMouseEnter('solutions')} onMouseLeave={handleMouseLeaveDropdown}>
              <button className="dropdown-toggle nav-link" onClick={() => toggleDropdown('solutions')}>
                Solutions <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              {(isMobileViewport ? (mobileMenuOpen && activeDropdown === 'solutions') : true) && (
                <div className={`dropdown-menu dropdown-grid-4 ${activeDropdown === 'solutions' ? 'active' : ''}`}>
                  {isMobileViewport ? (
                    <div className="mobile-accordion">
                      {mobileNavigationSections.find((section) => section.key === 'solutions')?.groups.map((group) => {
                        const subsectionKey = `solutions-${group.id}`;
                        const isGroupOpen = mobileOpenSection === 'solutions' && mobileOpenSubsection === subsectionKey;

                        return (
                          <div key={group.id} className="mobile-accordion-group">
                            <button
                              type="button"
                              className="mobile-accordion-trigger"
                              onClick={() => toggleMobileSubsection('solutions', group.id)}
                              aria-expanded={isGroupOpen}
                            >
                              <span>{group.title}</span>
                              <ChevronDown size={16} />
                            </button>
                            <div className={`mobile-accordion-content${isGroupOpen ? ' open' : ''}`}>
                              {group.links.map((link) => (
                                <Link key={link.href} href={link.href} onClick={handleLinkClick}>
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <>
                      <div className="dropdown-column">
                        <div className="column-header">BILLING SERVICES</div>
                        <Link href="/solutions/rcm-management" onClick={handleLinkClick}>Revenue Cycle Management</Link>
                        <Link href="/solutions/medical-billing-rcm" onClick={handleLinkClick}>Medical Billing & RCM</Link>
                        <Link href="/solutions/ar-management" onClick={handleLinkClick}>AR Management</Link>
                        <Link href="/solutions/ar-denial-fixation" onClick={handleLinkClick}>Denial Management & Appeals</Link>
                        <Link href="/solutions/old-aging-ar" onClick={handleLinkClick}>Old & Aging AR Recovery</Link>
                      </div>
                      <div className="dropdown-column">
                        <div className="column-header">CODING & COMPLIANCE</div>
                        <Link href="/solutions/medical-coding" onClick={handleLinkClick}>Medical Coding</Link>
                        <Link href="/solutions/medical-auditing" onClick={handleLinkClick}>Medical Auditing</Link>
                        <Link href="/solutions/compliance-reporting" onClick={handleLinkClick}>Compliance & Reporting</Link>
                        <Link href="/solutions/quality-assurance" onClick={handleLinkClick}>Quality Assurance</Link>
                      </div>
                      <div className="dropdown-column">
                        <div className="column-header">PRACTICE MANAGEMENT</div>
                        <Link href="/solutions/provider-credential" onClick={handleLinkClick}>Provider Credentialing</Link>
                        <Link href="/solutions/payer-insurer-enrollment" onClick={handleLinkClick}>Payer & Insurer Enrollment</Link>
                        <Link href="/solutions/practice-launch" onClick={handleLinkClick}>Practice Launch</Link>
                        <Link href="/solutions/operations-management" onClick={handleLinkClick}>Operations Management</Link>
                      </div>
                      <div className="dropdown-column">
                        <div className="column-header">ADVANCED SOLUTIONS</div>
                        <Link href="/solutions/marketing-patient-engagement" onClick={handleLinkClick}>Marketing & Patient Engagement</Link>
                        <Link href="/solutions/virtual-healthcare-solutions" onClick={handleLinkClick}>Virtual Healthcare Solutions</Link>
                        <Link href="/solutions/analytics-reporting" onClick={handleLinkClick}>Analytics & Reporting</Link>
                      </div>
                    </>
                  )}
                  <TrustBadgesSection onClick={handleLinkClick} />
                </div>
              )}
            </div>

            {/* Who We Serve Dropdown */}
            <div className={`nav-dropdown${activeDropdown === 'who-we-serve' ? ' active' : ''}`} onMouseEnter={() => handleMouseEnter('who-we-serve')} onMouseLeave={handleMouseLeaveDropdown}>
              <button className="dropdown-toggle nav-link" onClick={() => toggleDropdown('who-we-serve')}>
                Who We Serve <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              {(isMobileViewport ? (mobileMenuOpen && activeDropdown === 'who-we-serve') : true) && (
                <div className={`dropdown-menu dropdown-grid-4 ${activeDropdown === 'who-we-serve' ? 'active' : ''}`}>
                  {isMobileViewport ? (
                    <div className="mobile-accordion">
                      {mobileNavigationSections.find((section) => section.key === 'who-we-serve')?.groups.map((group) => {
                        const subsectionKey = `who-we-serve-${group.id}`;
                        const isGroupOpen = mobileOpenSection === 'who-we-serve' && mobileOpenSubsection === subsectionKey;

                        return (
                          <div key={group.id} className="mobile-accordion-group">
                            <button
                              type="button"
                              className="mobile-accordion-trigger"
                              onClick={() => toggleMobileSubsection('who-we-serve', group.id)}
                              aria-expanded={isGroupOpen}
                            >
                              <span>{group.title}</span>
                              <ChevronDown size={16} />
                            </button>
                            <div className={`mobile-accordion-content${isGroupOpen ? ' open' : ''}`}>
                              {group.links.map((link) => (
                                <Link key={link.href} href={link.href} onClick={handleLinkClick}>
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <>
                      <div className="dropdown-column">
                        <div className="column-header">Provider Organizations</div>
                        <Link href="/who-we-serve/start-ups" onClick={handleLinkClick}>Startup Practices</Link>
                        <Link href="/who-we-serve/small-medical-practices" onClick={handleLinkClick}>Small Medical Practices</Link>
                        <Link href="/who-we-serve/medium-large-medical-practices" onClick={handleLinkClick}>Medium & Large Medical Groups</Link>
                        <Link href="/who-we-serve/enterprise-medical-operation" onClick={handleLinkClick}>Enterprise Medical Operations</Link>
                        <Link href="/who-we-serve/fqhc" onClick={handleLinkClick}>Federally Qualified Health Centers</Link>
                        <Link href="/who-we-serve/member-centric-care" onClick={handleLinkClick}>Member Centric Care</Link>
                      </div>
                      {/* <div className="dropdown-column">
                        <div className="column-header">Dental Practices</div>
                        <Link href="/dental" onClick={handleLinkClick}>General Dentistry</Link>
                        <Link href="/dental" onClick={handleLinkClick}>Cosmetic Dentistry</Link>
                        <Link href="/dental" onClick={handleLinkClick}>Oral Surgery</Link>
                        <Link href="/dental" onClick={handleLinkClick}>Dental Implant Practices</Link>
                        <Link href="/dental" onClick={handleLinkClick}>Multi-location Dental Practices</Link>
                      </div> */}
                      <div className="dropdown-column">
                        <div className="column-header">Medical Specialties</div>
                        <Link href="/who-we-serve/psychiatry" onClick={handleLinkClick}>Psychiatry</Link>
                        <Link href="/who-we-serve/orthopedic" onClick={handleLinkClick}>Orthopedic</Link>
                        <Link href="/who-we-serve/cardiology" onClick={handleLinkClick}>Cardiology</Link>
                        <Link href="/who-we-serve/obgyn" onClick={handleLinkClick}>OB/GYN</Link>
                        <Link href="/who-we-serve/endocrinology" onClick={handleLinkClick}>Endocrinology</Link>
                        <Link href="/who-we-serve/neurology" onClick={handleLinkClick}>Neurology</Link>
                      </div>
                      <div className="dropdown-column">
                        <div className="column-header">Organizations & Partners</div>
                        <Link href="/who-we-serve/payers" onClick={handleLinkClick}>Medical Payers</Link>
                        <Link href="/who-we-serve/medical-order-transmission" onClick={handleLinkClick}>
                          Medical Order Transmission
                        </Link>
                        <Link href="/who-we-serve/hbs-marketing" onClick={handleLinkClick}>Marketing Partners</Link>
                        <Link href="/who-we-serve/developer-portal" onClick={handleLinkClick}>Developer</Link>
                        <Link href="/who-we-serve/mso" onClick={handleLinkClick}>MSO / Payer Partners</Link>
                      </div>
                    </>
                  )}
                  <TrustBadgesSection onClick={handleLinkClick} />
                </div>
              )}
            </div>

            {/* Resources Dropdown */}
            <div className={`nav-dropdown${activeDropdown === 'resources' ? ' active' : ''}`} onMouseEnter={() => handleMouseEnter('resources')} onMouseLeave={handleMouseLeaveDropdown}>
              <button className="dropdown-toggle nav-link" onClick={() => toggleDropdown('resources')}>
                Resources <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              {(isMobileViewport ? (mobileMenuOpen && activeDropdown === 'resources') : true) && (
                <div className={`dropdown-menu dropdown-grid-2 ${activeDropdown === 'resources' ? 'active' : ''}`}>
                  {isMobileViewport ? (
                    <div className="mobile-direct-links">
                      {mobileNavigationSections
                        .find((section) => section.key === 'resources')
                        ?.groups.flatMap((group) => group.links)
                        .map((link) => (
                          <Link key={link.href} href={link.href} onClick={handleLinkClick}>
                            {link.label}
                          </Link>
                        ))}
                    </div>
                  ) : (
                    <>
                      <div className="dropdown-column">
                        <div className="column-header">Case Studies</div>
                        <Link href="/case-study" onClick={handleLinkClick}>Case Studies</Link>
                      </div>
                      <div className="dropdown-column">
                        <div className="column-header">Blog</div>
                        <Link href="/blog" onClick={handleLinkClick}>Blog</Link>
                      </div>
                    </>
                  )}
                  <TrustBadgesSection onClick={handleLinkClick} />
                </div>
              )}
            </div>

            {/* Company Dropdown */}
            <div className={`nav-dropdown${activeDropdown === 'company' ? ' active' : ''}`} onMouseEnter={() => handleMouseEnter('company')} onMouseLeave={handleMouseLeaveDropdown}>
              <button className="dropdown-toggle nav-link" onClick={() => toggleDropdown('company')}>
                Company <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
              </button>
              {(isMobileViewport ? (mobileMenuOpen && activeDropdown === 'company') : true) && (
                <div className={`dropdown-menu dropdown-grid-2 ${activeDropdown === 'company' ? 'active' : ''}`}>
                  {isMobileViewport ? (
                    <div className="mobile-direct-links">
                      {mobileNavigationSections
                        .find((section) => section.key === 'company')
                        ?.groups.flatMap((group) => group.links)
                        .map((link) => (
                          <Link key={link.href} href={link.href} onClick={handleLinkClick}>
                            {link.label}
                          </Link>
                        ))}
                    </div>
                  ) : (
                    <>
                      <div className="dropdown-column">
                        <div className="column-header">ABOUT</div>
                        <Link href="/about" onClick={handleLinkClick}>About Us</Link>
                        <Link href="/article-28-facilities" onClick={handleLinkClick}>Article 28 Facilities</Link>
                      </div>
                      <div className="dropdown-column">
                        <div className="column-header">Consultation</div>
                        <Link href="/explore-partnership" onClick={handleLinkClick}>Explore Partnership</Link>
                        <Link href="/find-service" onClick={handleLinkClick}>Find Service</Link>
                      </div>
                    </>
                  )}
                  <TrustBadgesSection onClick={handleLinkClick} />
                </div>
              )}
            </div>

            {isMobileViewport && (
              <Link
                href="/contact"
                className="btn btn-primary mobile-menu-consultation"
                onClick={handleLinkClick}
              >
                Consultation
                <svg
                  className="arrow"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
            )}
          </div>
        </div>

        <div className="nav-right">
          <Link
            href="/enterprise"
            className="nav-enterprise-link"
            onClick={handleLinkClick}
          >
            <House size={16} strokeWidth={1.8} />
            <span>Enterprise</span>
          </Link>
          <div className="nav-menu-footer">
            <div className="nav-cta">
              <Link
                href="/contact"
                className="btn btn-primary"
                onClick={closeMobileMenu}
              >
                Consultation
                <svg
                  className="arrow"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
