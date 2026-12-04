import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

const STATUS_MESSAGES = [
  { max: 24, text: 'Initializing Three.js 3D Scene...' },
  { max: 54, text: 'Connecting MERN Stack & REST APIs...' },
  { max: 84, text: 'Loading Projects from Bhopal, India...' },
  { max: 100, text: 'Experience Ready — Welcome.' },
];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(1);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let rafId = 0;
    const duration = 1850;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth easeOutQuart progression from 1 to 100
      const eased = 1 - (1 - ratio) ** 3;
      const value = Math.max(1, Math.min(100, Math.round(1 + eased * 99)));
      setProgress(value);

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = prevOverflow;
          onComplete?.();
        }, 260);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  const currentMessage =
    STATUS_MESSAGES.find((m) => progress <= m.max)?.text || STATUS_MESSAGES[3].text;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader-overlay"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -36,
            filter: 'blur(14px)',
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-label="Loading portfolio"
        >
          <div className="preloader-orb" aria-hidden="true" />

          <div className="preloader-inner">
            <div className="preloader-brand">
              <span className="nav-brand-bracket">&lt;</span>
              <span>{PROFILE.brandHandle}</span>
              <span className="nav-brand-bracket">/&gt;</span>
            </div>

            <div className="preloader-counter">
              {String(progress).padStart(2, '0')}
              <span>%</span>
            </div>

            <div className="preloader-bar-track">
              <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
            </div>

            <div className="preloader-status-wrap">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentMessage}
                  initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
                  transition={{ duration: 0.22 }}
                  className="preloader-status-text"
                >
                  {currentMessage}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
