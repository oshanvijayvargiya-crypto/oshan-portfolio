import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github, Linkedin, Instagram, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import BlurRevealHeading from './BlurRevealHeading';

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_META = [
  { key: 'GitHub', Icon: Github },
  { key: 'LinkedIn', Icon: Linkedin },
  { key: 'Instagram', Icon: Instagram },
];

function WhatsAppIcon({ size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
      <path
        d="M12 2.2a9.8 9.8 0 0 0-8.46 14.74L2.2 21.8l5.02-1.31A9.8 9.8 0 1 0 12 2.2Z"
        stroke="#25D366"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 8.5c-.2-.45-.41-.46-.6-.47h-.51c-.18 0-.47.07-.71.33-.25.27-.94.92-.94 2.24s.96 2.6 1.1 2.78c.13.18 1.85 2.97 4.57 4.04 2.26.89 2.72.71 3.21.67.49-.05 1.58-.64 1.8-1.26.22-.63.22-1.16.16-1.27-.07-.11-.25-.18-.51-.31-.27-.14-1.58-.78-1.82-.87-.25-.09-.43-.13-.6.13-.18.27-.7.87-.85 1.05-.16.18-.32.2-.58.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.6-1.5-1.87-.16-.27-.02-.41.12-.55.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.14-.58-1.45-.82-1.97Z"
        fill="#25D366"
      />
    </svg>
  );
}

export default function ContactSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-blur-anim',
        { y: 28, opacity: 0, filter: 'blur(10px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,filter',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="section">
      <div className="container">
        <div className="glass-panel reach-out-card contact-blur-anim">
          <div className="reach-out-left">
            <div className="section-eyebrow">Reach Out to Me!</div>
            <BlurRevealHeading
              as="h3"
              text="Discuss a Project or Just Want to Say Hi?"
              accentWord="Project"
              className="section-title compact-title"
              style={{ marginBottom: 10 }}
            />
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 14, maxWidth: 540 }}>
              &ldquo;Aspiring Full-Stack Web Developer | CSE Student building MERN &amp; AI-powered
              digital products.&rdquo;
            </p>

            <div className="reach-out-meta">
              <span className="reach-out-chip">
                <MapPin size={14} color="#ff922b" /> {PROFILE.location}
              </span>
              <span className="reach-out-chip">
                Open for opportunities: <strong style={{ color: '#ffa94d', marginLeft: 4 }}>Yes</strong>
              </span>
            </div>

            <div className="reach-out-socials">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="social-pill-link whatsapp-pill-link"
                aria-label="Chat on WhatsApp"
              >
                <WhatsAppIcon size={17} />
                <span>WhatsApp</span>
                <ArrowUpRight size={14} opacity={0.75} />
              </a>

              {PROFILE.socials.map((social, idx) => {
                const Icon = SOCIAL_META[idx]?.Icon;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="social-pill-link"
                  >
                    {Icon && <Icon size={16} color="#ff922b" />}
                    <span>{social.label}</span>
                    <ArrowUpRight size={14} opacity={0.7} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="reach-out-right">
            <div className="profile-portrait-ring">
              <img src={PROFILE.avatar} alt={PROFILE.name} />
            </div>
            <div style={{ textAlign: 'center', marginTop: 10 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.96rem' }}>
                {PROFILE.name}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--accent-gold)' }}>
                {PROFILE.location}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
