import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { TECH_CATEGORIES } from '../data/portfolioData';
import { CurvePunctuation, TechLogoBadge } from './TechLogos';
import BlurRevealHeading from './BlurRevealHeading';

gsap.registerPlugin(ScrollTrigger);

const LOGO_LOOKUP = {
  HTML5: 'HTML5',
  CSS3: 'CSS3',
  'JavaScript (ES6+)': 'JavaScript',
  'React.js': 'React',
  'Three.js': 'Three.js',
  'Node.js': 'Node.js',
  'Express.js': 'Express.js',
  MongoDB: 'MongoDB',
  MySQL: 'MySQL',
  JWT: 'JWT',
  'Google Gemini API': 'Gemini AI',
  Git: 'Git',
  GitHub: 'GitHub',
  'VS Code': 'VS Code',
};

export default function TechStackSection() {
  const stackRef = useRef(null);
  const tickerWrapRef = useRef(null);
  const tickerTrackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Continuous horizontal sentence flow driven by GSAP ScrollTrigger scrub
      if (tickerTrackRef.current && tickerWrapRef.current) {
        const track = tickerTrackRef.current;
        gsap.fromTo(
          track,
          { x: '6%' },
          {
            x: () => `-${Math.max(track.scrollWidth - window.innerWidth + 120, 420)}px`,
            ease: 'none',
            scrollTrigger: {
              trigger: tickerWrapRef.current,
              start: 'top 95%',
              end: 'bottom 5%',
              scrub: 1.1,
            },
          }
        );
      }

      gsap.fromTo(
        '.stack-heading-blur',
        { y: 26, opacity: 0, filter: 'blur(12px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,filter',
          scrollTrigger: {
            trigger: stackRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.stack-card-anim',
        { y: 36, opacity: 0, filter: 'blur(10px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.75,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,filter',
          scrollTrigger: {
            trigger: '.stack-grid',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, stackRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stackRef}>
      {/* Horizontal GSAP ScrollTrigger Sentence Flow with inline SVG curves & tech logos */}
      <div ref={tickerWrapRef} className="horizontal-flow-wrapper">
        <div ref={tickerTrackRef} className="horizontal-flow-sentence">
          <span className="flow-word">Crafting</span>
          <span className="flow-word flow-italic">expressive</span>
          <TechLogoBadge name="HTML5" />
          <TechLogoBadge name="CSS3" />
          <TechLogoBadge name="JavaScript" />
          <CurvePunctuation />
          <span className="flow-word">interactive UIs with</span>
          <TechLogoBadge name="React" />
          <span className="flow-word flow-accent">&amp;</span>
          <TechLogoBadge name="Three.js" />
          <CurvePunctuation flip />
          <span className="flow-word">engineered on scalable</span>
          <TechLogoBadge name="Node.js" />
          <TechLogoBadge name="Express.js" />
          <span className="flow-word">REST APIs,</span>
          <CurvePunctuation />
          <span className="flow-word flow-italic">persisted in</span>
          <TechLogoBadge name="MongoDB" />
          <span className="flow-word">&amp;</span>
          <TechLogoBadge name="MySQL" />
          <span className="flow-word">, secured by</span>
          <TechLogoBadge name="JWT" />
          <CurvePunctuation flip />
          <span className="flow-word">supercharged with</span>
          <TechLogoBadge name="Gemini AI" />
          <span className="flow-word flow-accent">&amp; shipped via</span>
          <TechLogoBadge name="Git" />
          <TechLogoBadge name="GitHub" />
          <TechLogoBadge name="VS Code" />
        </div>
      </div>

      <section id="stack" className="section">
        <div className="container">
          <div className="section-header stack-heading-blur">
            <div>
              <div className="section-eyebrow">Tech Stack &amp; Tools</div>
              <BlurRevealHeading
                as="h3"
                text="Full-Stack Architecture & Capabilities"
                accentWord="Capabilities"
                className="section-title compact-title"
              />
            </div>
            <p className="section-subtitle">
              From responsive 3D frontends to authenticated REST APIs, relational/NoSQL databases,
              and Gemini AI integrations.
            </p>
          </div>

          <div className="stack-grid">
            {TECH_CATEGORIES.map((group) => (
              <div key={group.category} className="stack-card stack-card-anim">
                <h3 className="stack-card-title">
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: group.accent,
                      boxShadow: `0 0 12px ${group.accent}`,
                    }}
                  />
                  {group.category}
                </h3>
                <ul className="stack-list">
                  {group.items.map((tech) => {
                    const badgeName = LOGO_LOOKUP[tech];
                    return (
                      <li key={tech}>
                        {badgeName ? (
                          <TechLogoBadge name={badgeName} />
                        ) : (
                          <>
                            <Check size={15} color={group.accent} />
                            <span>{tech}</span>
                          </>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
