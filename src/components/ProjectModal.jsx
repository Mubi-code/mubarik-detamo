import { useEffect } from 'react';
import { ArrowUpRight, Github, Image, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const { caseStudy } = project;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <span className="modal-category">
              {project.category} · <strong>{project.status}</strong>
            </span>
            <h2 id="modal-project-title">{project.name}</h2>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {project.image && (
            <div className="modal-image">
              <img src={project.image} alt={project.imageAlt || project.name} />
            </div>
          )}

          {caseStudy && (
            <div className="case-study-grid">
              <div className="case-study-block">
                <h3>Overview</h3>
                <p>{caseStudy.overview}</p>
              </div>
              <div className="case-study-block">
                <h3>Problem Statement</h3>
                <p>{caseStudy.problem}</p>
              </div>
              <div className="case-study-block">
                <h3>Target Users</h3>
                <p>{caseStudy.targetUsers}</p>
              </div>
              <div className="case-study-block">
                <h3>Proposed Solution</h3>
                <p>{caseStudy.solution}</p>
              </div>
              {caseStudy.keyFeatures?.length > 0 && (
                <div className="case-study-block case-study-full">
                  <h3>Key Features</h3>
                  <ul>
                    {caseStudy.keyFeatures.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="case-study-block">
                <h3>System Architecture</h3>
                <p>{caseStudy.architecture}</p>
              </div>
              <div className="case-study-block">
                <h3>Challenges &amp; Solutions</h3>
                <p>{caseStudy.challenges}</p>
              </div>
              <div className="case-study-block">
                <h3>My Contribution</h3>
                <p>{caseStudy.contribution}</p>
              </div>
              <div className="case-study-block">
                <h3>Results &amp; Lessons Learned</h3>
                <p>{caseStudy.lessons}</p>
              </div>
            </div>
          )}

          {project.stack?.length > 0 && (
            <div className="modal-stack">
              <h3>Technology Stack</h3>
              <ul className="tag-list">
                {project.stack.map((tag, i) => (
                  <li key={`${tag}-${i}`}>{tag}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="modal-actions">
            {project.repo && (
              <a className="button button-dark" href={project.repo} target="_blank" rel="noreferrer">
                <Github size={16} /> View Source Code
              </a>
            )}
            {project.demo && (
              <a className="button button-plain" href={project.demo} target="_blank" rel="noreferrer">
                Live Demo <ArrowUpRight size={16} />
              </a>
            )}
            {project.fullImage && (
              <a className="button button-plain" href={project.fullImage} target="_blank" rel="noreferrer">
                <Image size={16} /> Full Screenshot
              </a>
            )}
            {(project.extraImages || []).map((shot) => (
              <a key={shot.href} className="button button-plain" href={shot.href} target="_blank" rel="noreferrer">
                <Image size={16} /> {shot.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
