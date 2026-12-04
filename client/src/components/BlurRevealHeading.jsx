import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Text-revealing heading component with responsive sizing, tight letter tracking,
 * smooth color transitions, and per-letter fade-in + slide-up + blur-reduction animation.
 */
export default function BlurRevealHeading({
  as: Tag = 'h3',
  text,
  accentWord = '',
  className = '',
  style,
  immediate = false,
  delay = 0,
}) {
  const headingRef = useRef(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      const letters = el.querySelectorAll('.reveal-letter');
      if (!letters.length) return;

      const animVars = {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.65,
        stagger: 0.022,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,filter',
      };

      if (!immediate) {
        animVars.scrollTrigger = {
          trigger: el,
          start: 'top 88%',
          once: true,
        };
      }

      gsap.fromTo(
        letters,
        {
          opacity: 0,
          y: 22,
          filter: 'blur(12px)',
        },
        animVars
      );
    }, headingRef);

    return () => ctx.revert();
  }, [text, immediate, delay]);

  const words = String(text || '').split(' ');

  return (
    <Tag ref={headingRef} className={`blur-reveal-heading ${className}`} style={style}>
      {words.map((word, wordIdx) => {
        const isAccent =
          accentWord && word.toLowerCase().replace(/[^a-z0-9]/g, '') === accentWord.toLowerCase();
        return (
          <span
            key={`${word}-${wordIdx}`}
            className={`reveal-word ${isAccent ? 'reveal-word-accent' : ''}`}
          >
            {Array.from(word).map((char, charIdx) => (
              <span key={`${char}-${charIdx}`} className="reveal-letter">
                {char}
              </span>
            ))}
            {wordIdx < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </Tag>
  );
}
