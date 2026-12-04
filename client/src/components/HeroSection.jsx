import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, Github, Linkedin, Instagram, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import BlurRevealHeading from './BlurRevealHeading';

const SOCIAL_ICONS = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Instagram: Instagram,
};

export default function HeroSection({ projectCount }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-blur-anim',
        {
          y: 26,
          opacity: 0,
          filter: 'blur(12px)',
        },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,filter',
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={heroRef} className="hero-section">
      <div className="container">
        <div className="hero-inner">
          <div className="status-pill hero-blur-anim">
            <span className="status-pulse" />
            <span>{PROFILE.availability}</span>
            <span style={{ opacity: 0.45 }}>|</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <MapPin size={13} /> {PROFILE.location}
            </span>
          </div>

          <div className="hero-title" style={{ marginBottom: 16 }}>
            <BlurRevealHeading
              as="h1"
              text="Hi all, I'm Oshan"
              accentWord="Oshan"
              className="hero-title"
              style={{ marginBottom: 4 }}
              immediate
            />
            <BlurRevealHeading
              as="h3"
              text="Full-Stack Web Developer."
              accentWord="Full-Stack"
              className="hero-title"
              style={{ marginBottom: 0, fontSize: 'clamp(2rem, 4.4vw, 3.6rem)' }}
              immediate
              delay={0.2}
            />
          </div>

          <p className="hero-subrole hero-blur-anim">
            {PROFILE.name} — {PROFILE.subRole}
          </p>

          <p className="hero-description hero-blur-anim">{PROFILE.heroIntro}</p>

          <div className="social-circles hero-blur-anim">
            {PROFILE.socials.map((social) => {
              const Icon = SOCIAL_ICONS[social.label];
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-circle-btn"
                  aria-label={social.label}
                  title={social.label}
                >
                  {Icon && <Icon size={19} />}
                </a>
              );
            })}
          </div>

          <div className="hero-actions hero-blur-anim">
            <a href="#contact" className="btn-primary">
              Contact Me <ArrowRight size={18} />
            </a>
            <a href="#projects" className="btn-secondary">
              Explore {projectCount} Live Projects
            </a>
            <a href="#about" className="btn-secondary">
              <Sparkles size={17} color="#ff922b" /> Ask AI Assistant
            </a>
          </div>

          <div className="hero-metrics hero-blur-anim">
            <div>
              <div className="metric-value">{projectCount}+ Live</div>
              <div className="metric-label">Vercel Production Deployments</div>
            </div>
            <div>
              <div className="metric-value">MERN + SQL</div>
              <div className="metric-label">MongoDB, Express, React, Node, MySQL</div>
            </div>
            <div>
              <div className="metric-value">Bhopal, IN</div>
              <div className="metric-label">CSE Student &amp; Full-Stack Builder</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
