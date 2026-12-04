import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollPct(Math.min(100, Math.max(0, (y / maxScroll) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="scroll-progress-bar" style={{ width: `${scrollPct}%` }} />
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#top" className="nav-brand">
          <span className="nav-brand-bracket">&lt;</span>
          <span>{PROFILE.brandHandle}</span>
          <span className="nav-brand-bracket">/&gt;</span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#about">About &amp; AI</a>
          <a href="#contact">Contact Me</a>
        </nav>

        <a href="#contact" className="nav-cta">
          Contact Me <ArrowUpRight size={16} />
        </a>
      </header>
    </>
  );
}
