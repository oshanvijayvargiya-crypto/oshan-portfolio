import { useEffect } from 'react';
import { ExternalLink, X, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 4 }}>
              {project.category}
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>{project.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary"
            style={{ padding: '8px 12px' }}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {project.image && (
          <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border-subtle)', marginBottom: 20 }}>
            <img src={project.image} alt={project.title} />
          </div>
        )}

        <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>{project.description}</p>

        {project.highlights?.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 10 }}>Key Highlights</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {project.highlights.map((item) => (
                <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#cbd5e1', fontSize: '0.92rem' }}>
                  <CheckCircle2 size={16} color={project.accentColor || '#22d3ee'} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="tech-tags" style={{ marginBottom: 22 }}>
          {(project.techStack || []).map((t) => (
            <span key={t} className="tech-tag">
              {t}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
            Open Live Site <ExternalLink size={16} />
          </a>
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn-secondary">
            GitHub Profile
          </a>
        </div>
      </div>
    </div>
  );
}
