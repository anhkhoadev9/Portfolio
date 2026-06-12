import { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import type { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={24} />
        </button>

        <div className="modal-image-wrapper">
          <img src={project.image} alt={project.title} className="modal-image" />
        </div>

        <div className="modal-body">
          <span className="modal-category">{project.category}</span>
          <h3 className="modal-title">{project.title}</h3>

          <div className="modal-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          <div className="modal-description-section">
            <h4 className="modal-section-title">Mô tả dự án</h4>
            <p className="modal-text">{project.longDescription || project.description}</p>
          </div>

          {project.challenge && (
            <div className="modal-description-section">
              <h4 className="modal-section-title">Thách thức / Bài toán</h4>
              <p className="modal-text">{project.challenge}</p>
            </div>
          )}

          {project.solution && (
            <div className="modal-description-section">
              <h4 className="modal-section-title">Giải pháp & Công nghệ</h4>
              <p className="modal-text">{project.solution}</p>
            </div>
          )}

          {project.result && (
            <div className="modal-description-section">
              <h4 className="modal-section-title">Kết quả đạt được</h4>
              <p className="modal-text">{project.result}</p>
            </div>
          )}

          <div className="modal-actions">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <ExternalLink size={18} />
                <span>Xem Demo trực tiếp</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <GithubIcon size={18} />
                <span>Mã nguồn GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(8px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }
        .modal-content {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          width: 100%;
          max-width: 800px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          box-shadow: var(--shadow-xl);
          display: flex;
          flex-direction: column;
        }
        .modal-close-btn {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          width: 40px;
          height: 40px;
          background-color: rgba(15, 23, 42, 0.5);
          border: none;
          color: #ffffff;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: background-color var(--transition-fast);
        }
        .modal-close-btn:hover {
          background-color: rgba(15, 23, 42, 0.8);
        }
        .modal-image-wrapper {
          width: 100%;
          height: 320px;
          overflow: hidden;
          background-color: var(--bg-secondary);
        }
        .modal-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .modal-body {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .modal-category {
          color: var(--accent);
          font-weight: 700;
          text-transform: uppercase;
          font-size: 0.875rem;
          letter-spacing: 0.05em;
        }
        .modal-title {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: -0.01em;
          margin-top: -0.5rem;
        }
        .modal-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }
        .tag {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-secondary);
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
        }
        .modal-description-section {
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
        }
        .modal-section-title {
          font-size: 1.15rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: var(--text-primary);
        }
        .modal-text {
          color: var(--text-secondary);
          line-height: 1.7;
          font-size: 0.975rem;
        }
        .modal-actions {
          display: flex;
          gap: 1rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1.75rem;
          margin-top: 1rem;
        }

        @media (max-width: 768px) {
          .modal-overlay {
            padding: 1rem;
          }
          .modal-image-wrapper {
            height: 200px;
          }
          .modal-body {
            padding: 1.5rem;
            gap: 1.25rem;
          }
          .modal-title {
            font-size: 1.5rem;
          }
          .modal-actions {
            flex-direction: column;
            gap: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
};
