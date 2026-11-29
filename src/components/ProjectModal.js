import React, { useEffect } from 'react';
import { getProjectDetails } from '../data/projectDetails';
import ProjectArtwork from './ProjectArtwork';

export default function ProjectModal({ project, onClose, lang }) {
  const details = getProjectDetails(lang, project?.id);
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeButton = document.querySelector('.modal-close-btn');
    closeButton?.focus();
    const trapFocus = (event) => {
      if (event.key !== 'Tab') return;
      const items = document.querySelectorAll('.modal-card a[href], .modal-card button:not([disabled])');
      if (!items.length) return;
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items[items.length - 1].focus(); }
      else if (!event.shiftKey && document.activeElement === items[items.length - 1]) { event.preventDefault(); items[0].focus(); }
    };
    window.addEventListener('keydown', trapFocus);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keydown', trapFocus);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="project-modal-title" aria-describedby="project-modal-objective">
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label={lang === 'tr' ? 'Projeyi kapat' : 'Close project details'}
        >
          ✕
        </button>

        <div className="modal-badge-row">
          <span className="modal-pill">{project.badge}</span>
          <span className="modal-category font-mono">SYS_CAT // {project.category.toUpperCase()}</span>
        </div>

        <h2 id="project-modal-title" className="modal-title">{project.title}</h2>

        <ProjectArtwork id={project.id} lang={lang} />

        <section className="modal-desc-section">
          <h3 className="modal-section-title">{lang === 'tr' ? 'Proje Amacı' : 'Project Objective'}</h3>
          <p id="project-modal-objective" className="modal-body-text">{details.objective}</p>
        </section>

        <section className="modal-desc-section">
          <h3 className="modal-section-title">{lang === 'tr' ? 'Kişisel Katkı' : 'My Contribution'}</h3>
          <p className="modal-body-text">{details.contribution}</p>
        </section>

        <div className="modal-desc-section">
          <h3 className="modal-section-title">{lang === 'tr' ? 'Mimari ve Kapsam' : 'Architecture & Scope'}</h3>
          <p className="modal-body-text modal-architecture">{details.architecture}</p>
          <p className="modal-body-text">{project.fullDesc}</p>
        </div>

        <section className="modal-desc-section modal-validation">
          <h3 className="modal-section-title">{lang === 'tr' ? 'Test ve Doğrulama' : 'Testing & Validation'}</h3>
          <p className="modal-body-text">{details.validation}</p>
        </section>

        {project.keyFeatures && (
          <div className="modal-features-section">
            <h3 className="modal-section-title">
              {lang === 'tr' ? 'Teknik Kapsam' : 'Technical Scope'}
            </h3>
            <ul className="modal-features-list">
              {project.keyFeatures.map((feat, idx) => (
                <li key={idx}>
                  <span className="feat-check">✓</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="modal-tags-section">
            <h3 className="modal-section-title">
            {lang === 'tr' ? 'Kullanılan Teknolojiler & Araçlar' : 'Technologies & Stack'}
            </h3>
          <div className="modal-tags-grid">
            {project.tags.map((tag) => (
              <span key={tag} className="tech-tag font-mono">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-github-link"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.43-2.68 5.41-5.24 5.7.42.36.79 1.09.79 2.2 0 1.59-.01 2.87-.01 3.26 0 .31.21.68.8.56C20.71 21.39 24 17.08 24 12c0-6.27-5.23-11.5-12-11.5z" />
              </svg>
              <span>{lang === 'tr' ? 'GitHub Profilini Aç' : 'Open GitHub Profile'}</span>
            </a>
          )}
          <span className="github-note">{lang === 'tr' ? 'Bu bağlantı profil sayfasına gider; projeye özel depo bağlantısı paylaşılmamış.' : 'This opens the profile; no project specific repository link was provided.'}</span>
          <button type="button" className="btn-modal-close" onClick={onClose}>
            {lang === 'tr' ? 'Kapat' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
