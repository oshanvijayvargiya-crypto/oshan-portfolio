import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, ExternalLink, Eye } from 'lucide-react';
import CircularGallery, { createFallbackCardImage } from './CircularGallery';
import DeckPlayer from './DeckPlayer';
import BlurRevealHeading from './BlurRevealHeading';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsShowcase({ projects, dataSource, onSelectProject }) {
  const sectionRef = useRef(null);
  const galleryRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory]);

  const activeProject = filtered[activeIndex] || filtered[0] || projects[0];

  const galleryItems = useMemo(() => {
    const source = filtered.length >= 3 ? filtered : projects;
    return source.map((p) => ({
      image: p.image || createFallbackCardImage(p.title, p.category),
      text: p.title,
      payload: p,
    }));
  }, [filtered, projects]);

  const handleGalleryClick = useCallback(
    (project) => {
      if (project) onSelectProject(project);
    },
    [onSelectProject]
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.projects-heading-blur',
        { y: 24, opacity: 0, filter: 'blur(10px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.8,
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
    <section id="projects" ref={sectionRef} className="section">
      <div className="container">
        <div className="section-header projects-heading-blur">
          <div>
            <div className="section-eyebrow">
              Big Projects · Loaded from {dataSource === 'mongodb' ? 'MongoDB' : 'Express API'}
            </div>
            <BlurRevealHeading
              as="h3"
              text="Featured Full-Stack & UI Projects"
              accentWord="Projects"
              className="section-title compact-title"
            />
          </div>
          <p className="section-subtitle">
            WebGL 3D curved showcase above + interactive swipeable Framer Motion deck below.
          </p>
        </div>

        <div className="circular-gallery-shell projects-heading-blur">
          <CircularGallery
            items={galleryItems}
            bend={3.0}
            textColor="#ffa94d"
            borderRadius={0.07}
            font="bold 26px Syne, sans-serif"
            scrollSpeed={2.2}
            scrollEase={0.04}
            onItemClick={handleGalleryClick}
            galleryRef={galleryRef}
          />
          <div className="gallery-hud-bar">
            <button
              type="button"
              className="gallery-hud-btn"
              aria-label="Previous project card"
              onClick={() => galleryRef.current?.step(-1)}
            >
              <ChevronLeft size={16} />
            </button>
            <span className="gallery-hud-hint">
              Auto-looping · Drag or click any 3D card
            </span>
            <button
              type="button"
              className="gallery-hud-btn"
              aria-label="Next project card"
              onClick={() => galleryRef.current?.step(1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Project Selector + Framer Motion DeckPlayer (no images on lower cards) */}
        <div className="project-stage-grid projects-heading-blur">
          <div className="glass-panel project-selector-panel">
            <div className="project-index-list">
              {filtered.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={project._id || project.slug}
                    type="button"
                    className={`project-index-item ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="project-index-num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="project-index-text">
                      <strong>{project.title}</strong>
                      <small>{project.category}</small>
                    </span>
                    <span className="project-index-dot" />
                  </button>
                );
              })}
            </div>

            {activeProject && (
              <div className="active-project-meta">
                <div className="tech-tags" style={{ marginBottom: 12 }}>
                  {(activeProject.techStack || []).map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ padding: '9px 15px', fontSize: '0.84rem' }}
                    onClick={() => onSelectProject(activeProject)}
                  >
                    <Eye size={15} /> Inspect Details
                  </button>
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                    style={{ padding: '9px 16px', fontSize: '0.84rem' }}
                  >
                    Visit Live Site <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="deck-player-outer">
            <DeckPlayer
              projects={filtered}
              activeIndex={activeIndex}
              onChangeIndex={setActiveIndex}
              onSelectProject={onSelectProject}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
