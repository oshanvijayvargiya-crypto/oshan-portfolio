import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin, Zap, CheckCircle2 } from 'lucide-react';
import { WHAT_I_DO, PROFICIENCY_BARS, EDUCATION_INFO } from '../data/portfolioData';
import BlurRevealHeading from './BlurRevealHeading';

gsap.registerPlugin(ScrollTrigger);

export default function WhatIDoAndProficiency() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.blur-scroll-reveal',
        { y: 36, opacity: 0, filter: 'blur(12px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,filter',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.utils.toArray('.proficiency-fill').forEach((bar) => {
        const target = bar.getAttribute('data-level') || '80';
        gsap.to(bar, {
          width: `${target}%`,
          duration: 1.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bar,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="section">
      <div className="container">
        <div className="two-col-grid">
          <div className="glass-panel blur-scroll-reveal">
            <div className="section-eyebrow">What I Do</div>
            <BlurRevealHeading
              as="h3"
              text="Crafting Interactive Frontends & Scalable Backends"
              accentWord="Scalable"
              className="section-title compact-title"
              style={{ marginBottom: 10 }}
            />
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--accent-gold)' }}>
              {WHAT_I_DO.tagline}
            </p>

            <ul className="bullet-list" style={{ marginTop: 14, gap: 10 }}>
              {WHAT_I_DO.bullets.map((item) => (
                <li key={item} style={{ fontSize: '0.9rem' }}>
                  <Zap size={16} color="#ff6b1a" style={{ flexShrink: 0, marginTop: 3 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel blur-scroll-reveal">
            <div className="section-eyebrow">Proficiency</div>
            <BlurRevealHeading
              as="h3"
              text="Technical Depth"
              accentWord="Depth"
              className="section-title compact-title"
              style={{ marginBottom: 18 }}
            />

            {PROFICIENCY_BARS.map((skill) => (
              <div key={skill.label} className="proficiency-item">
                <div className="proficiency-header">
                  <span>{skill.label}</span>
                  <span style={{ color: 'var(--accent-gold)', fontFamily: 'var(--font-mono)' }}>
                    {skill.level}%
                  </span>
                </div>
                <div className="proficiency-track">
                  <div className="proficiency-fill" data-level={skill.level} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="education" className="glass-panel education-card blur-scroll-reveal">
          {EDUCATION_INFO.map((edu) => (
            <div key={edu.degree} style={{ width: '100%' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: 'rgba(255, 107, 26, 0.16)',
                      border: '1px solid rgba(255, 107, 26, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <GraduationCap size={26} color="#ff922b" />
                  </div>
                  <div>
                    <div className="section-eyebrow" style={{ marginBottom: 2 }}>
                      Education
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
                      {edu.degree}
                    </h3>
                  </div>
                </div>

                <div className="edu-meta-col">
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--accent-gold)', fontWeight: 600 }}>
                    <MapPin size={15} /> {edu.institution}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {edu.period}
                  </div>
                </div>
              </div>

              <p style={{ color: 'var(--text-secondary)', marginBottom: 14 }}>{edu.summary}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
                {edu.highlights.map((h) => (
                  <span key={h} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', color: '#fed7aa' }}>
                    <CheckCircle2 size={15} color="#ff6b1a" /> {h}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
