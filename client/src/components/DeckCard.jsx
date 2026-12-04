import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
} from 'lucide-react';

export default function DeckCard({
  project,
  index,
  total,
  onNext,
  onPrev,
  onInspect,
  isBackground = false,
}) {
  const highlights = (project.highlights || []).slice(0, 2);

  return (
    <div className={`deck-player-card ${isBackground ? 'is-bg' : 'is-front'}`}>
      <div className="deck-card-glow" aria-hidden="true" />

      <div className="deck-card-content">
        <div className="deck-card-eyebrow-row">
          <span className="deck-card-cat-pill">{project.category}</span>
          <span className="deck-card-counter">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        <motion.h4
          layoutId={!isBackground ? `deck-title-${project.slug}` : undefined}
          className="deck-card-big-title"
        >
          {project.title}
        </motion.h4>

        <p className="deck-card-sub">{project.tagline}</p>

        <p className="deck-card-summary">{project.description}</p>

        {highlights.length > 0 && (
          <ul className="deck-highlights-list">
            {highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={14} color="#ff922b" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {!isBackground && (
          <div className="deck-card-footer-bar">
            <div className="deck-card-actions" style={{ marginTop: 0 }}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="deck-cta-primary"
                onClick={(e) => e.stopPropagation()}
              >
                Visit Live <ArrowUpRight size={14} />
              </a>
              <button
                type="button"
                className="deck-cta-secondary"
                onClick={(e) => {
                  e.stopPropagation();
                  onInspect?.(project);
                }}
              >
                <Eye size={14} /> Details
              </button>
            </div>

            <div className="deck-swipe-arrows" onClick={(e) => e.stopPropagation()}>
              <button type="button" onClick={onPrev} aria-label="Previous project card">
                <ChevronLeft size={16} />
              </button>
              <button type="button" onClick={onNext} aria-label="Next project card">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
