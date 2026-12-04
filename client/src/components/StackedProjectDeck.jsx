import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowUpRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Pause,
  Play,
  Sparkles,
  Vote,
  Flame,
} from 'lucide-react';

function getCategoryIcon(category = '', slug = '') {
  if (slug.includes('crescent') || slug.includes('udai') || category.includes('Hospitality')) {
    return Building2;
  }
  if (slug.includes('last-min')) return Flame;
  if (slug.includes('codeinsight')) return Code2;
  if (slug.includes('votemitra')) return Vote;
  return Sparkles;
}

export default function StackedProjectDeck({
  projects,
  activeIndex,
  onChangeIndex,
  onSelectProject,
}) {
  const deckRef = useRef(null);
  const exitingCardRef = useRef(null);
  const frontCardRef = useRef(null);
  const [exitingProject, setExitingProject] = useState(null);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const dragStartX = useRef(null);

  const count = projects.length;

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setExitingProject(projects[activeIndex]);
    onChangeIndex((activeIndex + 1) % count);
  }, [activeIndex, count, onChangeIndex, projects]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setExitingProject(projects[activeIndex]);
    onChangeIndex((activeIndex - 1 + count) % count);
  }, [activeIndex, count, onChangeIndex, projects]);

  // Auto-cycle like the reference video unless hovered or paused
  useEffect(() => {
    if (!isAutoPlay || isHovered || count <= 1) return undefined;
    const timer = window.setInterval(goNext, 3400);
    return () => window.clearInterval(timer);
  }, [goNext, isAutoPlay, isHovered, count]);

  // Animate exiting card dropping downward with blur + new front card rotating & scaling into focus
  useEffect(() => {
    if (frontCardRef.current) {
      gsap.fromTo(
        frontCardRef.current,
        { scale: 0.94, rotation: -5, y: -10, filter: 'blur(3px)' },
        {
          scale: 1,
          rotation: 0,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,filter',
        }
      );
    }

    if (exitingProject && exitingCardRef.current) {
      gsap.fromTo(
        exitingCardRef.current,
        { y: 0, scale: 1, opacity: 1, rotation: 0, filter: 'blur(0px)' },
        {
          y: 260,
          scale: 0.88,
          opacity: 0,
          rotation: 3,
          filter: 'blur(8px)',
          duration: 0.58,
          ease: 'power2.in',
          onComplete: () => setExitingProject(null),
        }
      );
    }
  }, [activeIndex, exitingProject]);

  if (!count) return null;

  // Build visible stack layers (front + up to 3 tilted cards behind it)
  const visibleLayers = [];
  const maxDepth = Math.min(count, 4);
  for (let depth = maxDepth - 1; depth >= 0; depth -= 1) {
    const idx = (activeIndex + depth) % count;
    visibleLayers.push({ project: projects[idx], depth, idx });
  }

  const backRotations = [0, -6.5, 6, -10.5];
  const backOffsets = [
    { x: 0, y: 0, scale: 1, opacity: 1, blur: 0 },
    { x: -10, y: -12, scale: 0.95, opacity: 0.72, blur: 1.5 },
    { x: 12, y: -22, scale: 0.9, opacity: 0.48, blur: 2.5 },
    { x: -14, y: -30, scale: 0.85, opacity: 0.28, blur: 3.5 },
  ];

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(diff) > 40) {
      if (diff < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      className="stacked-deck-wrapper"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        ref={deckRef}
        className="stacked-deck-stage"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {visibleLayers.map(({ project, depth }) => {
          const isFront = depth === 0;
          const pose = backOffsets[depth] || backOffsets[3];
          const rot = backRotations[depth] || 0;
          const Icon = getCategoryIcon(project.category, project.slug);

          return (
            <div
              key={`${project.slug}-layer-${depth}`}
              ref={isFront ? frontCardRef : null}
              className={`deck-card ${isFront ? 'is-front' : 'is-back'}`}
              style={{
                zIndex: 20 - depth,
                transform: isFront
                  ? undefined
                  : `translate3d(${pose.x}px, ${pose.y}px, 0) scale(${pose.scale}) rotate(${rot}deg)`,
                opacity: pose.opacity,
                filter: pose.blur ? `blur(${pose.blur}px)` : undefined,
                pointerEvents: isFront ? 'auto' : 'none',
              }}
              onClick={() => isFront && onSelectProject(project)}
            >
              <div className="deck-card-top">
                <span className="deck-icon-badge" title={project.category}>
                  <Icon size={16} color="#ffa94d" />
                </span>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="deck-arrow-btn"
                  title="Open Live Website"
                  aria-label={`Open ${project.title} live website`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <h4 className="deck-card-title">{project.title}</h4>

              <div className="deck-card-image-box">
                {project.image ? (
                  <img src={project.image} alt={project.title} loading="lazy" />
                ) : (
                  <div className="project-placeholder">
                    <Sparkles size={22} color="#ff922b" />
                  </div>
                )}
                <span className="deck-floating-pill">{project.category}</span>
              </div>

              <p className="deck-card-desc">{project.description}</p>
            </div>
          );
        })}

        {/* Exiting front card dropping downward out of frame */}
        {exitingProject && (
          <div ref={exitingCardRef} className="deck-card is-exiting" style={{ zIndex: 30, pointerEvents: 'none' }}>
            <div className="deck-card-top">
              <span className="deck-icon-badge">
                <Sparkles size={16} color="#ffa94d" />
              </span>
              <span className="deck-arrow-btn">
                <ArrowUpRight size={16} />
              </span>
            </div>
            <h4 className="deck-card-title">{exitingProject.title}</h4>
            <div className="deck-card-image-box">
              {exitingProject.image && <img src={exitingProject.image} alt="" />}
              <span className="deck-floating-pill">{exitingProject.category}</span>
            </div>
            <p className="deck-card-desc">{exitingProject.description}</p>
          </div>
        )}
      </div>

      {/* Deck Controls */}
      <div className="deck-controls">
        <button type="button" className="gallery-hud-btn" onClick={goPrev} aria-label="Previous card">
          <ChevronLeft size={16} />
        </button>

        <div className="deck-dots">
          {projects.map((p, idx) => (
            <button
              key={p.slug}
              type="button"
              className={`deck-dot ${idx === activeIndex ? 'active' : ''}`}
              aria-label={`Show ${p.title}`}
              onClick={() => {
                if (idx !== activeIndex) {
                  setExitingProject(projects[activeIndex]);
                  onChangeIndex(idx);
                }
              }}
            />
          ))}
        </div>

        <button
          type="button"
          className="gallery-hud-btn"
          onClick={() => setIsAutoPlay((p) => !p)}
          aria-label={isAutoPlay ? 'Pause deck auto-play' : 'Play deck auto-play'}
          title={isAutoPlay ? 'Pause' : 'Auto Play'}
        >
          {isAutoPlay ? <Pause size={14} /> : <Play size={14} />}
        </button>

        <button type="button" className="gallery-hud-btn" onClick={goNext} aria-label="Next card">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
