import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import DeckCard from './DeckCard';

const swipeVariants = {
  enter: () => ({
    scale: 0.95,
    y: -28,
    opacity: 0.65,
    zIndex: 2,
    x: 0,
  }),
  center: {
    zIndex: 3,
    x: 0,
    y: 0,
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.42,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: (direction) => ({
    zIndex: 3,
    x: direction > 0 ? 320 : -320,
    opacity: 0,
    scale: 1,
    rotate: direction > 0 ? 9 : -9,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export default function DeckPlayer({
  projects,
  activeIndex,
  onChangeIndex,
  onSelectProject,
}) {
  const [direction, setDirection] = useState(1);
  const [isMobileAuto, setIsMobileAuto] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
  );

  const count = projects.length;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const handleResize = (e) => setIsMobileAuto(e.matches);
    mq.addEventListener('change', handleResize);
    return () => mq.removeEventListener('change', handleResize);
  }, []);

  const handleNext = useCallback(() => {
    if (count <= 1) return;
    setDirection(1);
    onChangeIndex((activeIndex + 1) % count);
  }, [activeIndex, count, onChangeIndex]);

  const handlePrev = useCallback(() => {
    if (count <= 1) return;
    setDirection(-1);
    onChangeIndex((activeIndex - 1 + count) % count);
  }, [activeIndex, count, onChangeIndex]);

  // Auto-shuffle cards smoothly on mobile view
  useEffect(() => {
    if (!isMobileAuto || count <= 1) return undefined;
    const interval = window.setInterval(() => {
      setDirection(1);
      onChangeIndex((prev) => (prev + 1) % count);
    }, 3400);
    return () => window.clearInterval(interval);
  }, [isMobileAuto, count, onChangeIndex]);

  if (!count) return null;

  const safeIdx = activeIndex % count;
  const activeProject = projects[safeIdx];
  const nextProject = projects[(safeIdx + 1) % count];
  const nextNextProject = projects[(safeIdx + 2) % count];

  return (
    <div className="deck-player-stage">
      {count > 2 && (
        <motion.div
          key={`bg2-${nextNextProject.slug}`}
          className="deck-layer deck-layer-bg2"
          initial={{ scale: 0.86, y: -52, opacity: 0 }}
          animate={{ scale: 0.9, y: -52, zIndex: 1, opacity: 0.45 }}
          transition={{ duration: 0.4 }}
        >
          <DeckCard
            project={nextNextProject}
            index={(safeIdx + 2) % count}
            total={count}
            isBackground
          />
        </motion.div>
      )}

      {count > 1 && (
        <motion.div
          key={`bg1-${nextProject.slug}`}
          className="deck-layer deck-layer-bg1"
          initial={{ scale: 0.92, y: -26, opacity: 0.35 }}
          animate={{ scale: 0.95, y: -26, zIndex: 2, opacity: 0.78 }}
          transition={{ duration: 0.4 }}
        >
          <DeckCard
            project={nextProject}
            index={(safeIdx + 1) % count}
            total={count}
            isBackground
          />
        </motion.div>
      )}

      <AnimatePresence custom={direction} mode="popLayout">
        <motion.div
          key={activeProject.slug}
          custom={direction}
          variants={swipeVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="deck-layer deck-layer-active"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.65}
          onDragEnd={(_e, { offset }) => {
            if (offset.x < -75) {
              handleNext();
            } else if (offset.x > 75) {
              handlePrev();
            }
          }}
        >
          <DeckCard
            project={activeProject}
            index={safeIdx}
            total={count}
            onNext={handleNext}
            onPrev={handlePrev}
            onInspect={onSelectProject}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
