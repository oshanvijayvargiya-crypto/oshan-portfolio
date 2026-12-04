import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function PillNav({
  logo = PROFILE.avatar,
  logoAlt = PROFILE.name,
  items = [
    { label: 'Skills', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Projects', href: '#projects' },
    { label: 'About & AI', href: '#about' },
    { label: 'Contact Me', href: '#contact' },
  ],
  activeHref: controlledActiveHref,
  baseColor = 'rgba(10, 8, 7, 0.78)',
  pillColor = 'rgba(255, 107, 26, 0.1)',
  pillTextColor = '#fafaf9',
  hoveredPillTextColor = '#090605',
  accentColor = '#ff6b1a',
  ease = 'power3.out',
  initialLoadAnimation = true,
}) {
  const navRef = useRef(null);
  const logoRef = useRef(null);
  const circleRefs = useRef([]);
  const textDefaultRefs = useRef([]);
  const textHoverRefs = useRef([]);
  const [activeHref, setActiveHref] = useState(controlledActiveHref || items[0]?.href || '#top');
  const [scrollPct, setScrollPct] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (controlledActiveHref) setActiveHref(controlledActiveHref);
  }, [controlledActiveHref]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollPct(Math.min(100, Math.max(0, (y / maxScroll) * 100)));

      // Sync active pill with visible section
      const offsets = items
        .map((item) => {
          if (!item.href.startsWith('#')) return null;
          const el = document.querySelector(item.href);
          if (!el) return null;
          return { href: item.href, top: el.getBoundingClientRect().top };
        })
        .filter(Boolean);

      const current = offsets.filter((o) => o.top <= 220).pop();
      if (current) setActiveHref(current.href);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  useEffect(() => {
    if (!initialLoadAnimation || !navRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -24, opacity: 0, filter: 'blur(10px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.85, ease, clearProps: 'transform,filter' }
      );
      gsap.fromTo(
        '.pill-nav-item',
        { y: -10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, delay: 0.15, ease }
      );
    }, navRef);
    return () => ctx.revert();
  }, [ease, initialLoadAnimation]);

  const handleLogoEnter = () => {
    if (!logoRef.current) return;
    gsap.to(logoRef.current, { rotation: '+=360', duration: 0.75, ease: 'power2.out' });
  };

  const handlePillEnter = (idx) => {
    const circle = circleRefs.current[idx];
    const tDef = textDefaultRefs.current[idx];
    const tHov = textHoverRefs.current[idx];
    if (circle) {
      gsap.killTweensOf(circle);
      gsap.to(circle, { scale: 2.3, y: '0%', duration: 0.42, ease });
    }
    if (tDef) gsap.to(tDef, { y: '-120%', opacity: 0, duration: 0.28, ease });
    if (tHov) gsap.to(tHov, { y: '0%', opacity: 1, duration: 0.3, ease });
  };

  const handlePillLeave = (idx) => {
    const circle = circleRefs.current[idx];
    const tDef = textDefaultRefs.current[idx];
    const tHov = textHoverRefs.current[idx];
    if (circle) {
      gsap.killTweensOf(circle);
      gsap.to(circle, { scale: 0, y: '100%', duration: 0.35, ease });
    }
    if (tDef) gsap.to(tDef, { y: '0%', opacity: 1, duration: 0.28, ease });
    if (tHov) gsap.to(tHov, { y: '120%', opacity: 0, duration: 0.28, ease });
  };

  return (
    <>
      <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} />
      <header
        ref={navRef}
        className={`pill-navbar ${scrolled ? 'scrolled' : ''}`}
        style={{ background: baseColor }}
      >
        <a
          href="#top"
          className="pill-logo-link"
          onMouseEnter={handleLogoEnter}
          onClick={() => setActiveHref('#top')}
        >
          <span ref={logoRef} className="pill-logo-orb">
            {logo ? (
              <img src={logo} alt={logoAlt} />
            ) : (
              <span>OV</span>
            )}
          </span>
          <span className="nav-brand">
            <span className="nav-brand-bracket">&lt;</span>
            <span>{PROFILE.brandHandle}</span>
            <span className="nav-brand-bracket">/&gt;</span>
          </span>
        </a>

        <nav className="pill-nav-list" aria-label="Primary Navigation">
          {items.map((item, idx) => {
            const isActive = activeHref === item.href;
            const isExternal = item.href.startsWith('http');
            return (
              <a
                key={item.href}
                href={item.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                aria-label={item.ariaLabel || item.label}
                className={`pill-nav-item ${isActive ? 'is-active' : ''}`}
                style={{
                  background: isActive ? accentColor : pillColor,
                  color: isActive ? hoveredPillTextColor : pillTextColor,
                }}
                onMouseEnter={() => !isActive && handlePillEnter(idx)}
                onMouseLeave={() => !isActive && handlePillLeave(idx)}
                onClick={() => setActiveHref(item.href)}
              >
                {!isActive && (
                  <span
                    ref={(el) => {
                      circleRefs.current[idx] = el;
                    }}
                    className="pill-hover-circle"
                    style={{ background: accentColor }}
                    aria-hidden="true"
                  />
                )}
                <span className="pill-label-stack">
                  <span
                    ref={(el) => {
                      textDefaultRefs.current[idx] = el;
                    }}
                    className="pill-label-default"
                  >
                    {item.label}
                  </span>
                  {!isActive && (
                    <span
                      ref={(el) => {
                        textHoverRefs.current[idx] = el;
                      }}
                      className="pill-label-hover"
                      style={{ color: hoveredPillTextColor }}
                      aria-hidden="true"
                    >
                      {item.label}
                    </span>
                  )}
                </span>
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="pill-mobile-toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {mobileOpen && (
        <div className="pill-mobile-drawer">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`pill-mobile-link ${activeHref === item.href ? 'is-active' : ''}`}
              onClick={() => {
                setActiveHref(item.href);
                setMobileOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
