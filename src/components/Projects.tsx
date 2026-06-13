import { useState } from 'react';
import type { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { ArrowUpRight } from 'lucide-react';

interface ProjectsProps {
  projects: Project[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Extract unique categories (e.g. All, Fullstack, Frontend)
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const translateCategory = (cat: string) => {
    switch(cat) {
      case 'All': return 'Tất cả';
      case 'Fullstack': return 'Fullstack';
      case 'Frontend': return 'Frontend';
      case 'Backend': return 'Backend';
      default: return cat;
    }
  };

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Sản phẩm</span>
          <h2 className="section-title">Dự Án Nổi Bật</h2>
        </div>

        {/* Categories Filters */}
        <div className="projects-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {translateCategory(category)}
            </button>
          ))}
        </div>
        

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card animate-fade-in">
              <div className="project-card-image-wrapper">
                <img src={project.image} alt={project.title} className="project-card-image" />
                <div className="project-card-overlay">
                  <button 
                    onClick={() => setSelectedProject(project)} 
                    className="project-overlay-btn"
                  >
                    <span>Xem chi tiết</span>
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </div>

              <div className="project-card-info">
                <span className="project-card-category">{project.category}</span>
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.description}</p>
                <div className="project-card-tags">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="project-tag-more">+{project.tags.length - 4}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Render Project Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

      <style>{`
        .projects-filters {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3.5rem;
        }
        .filter-btn {
          background-color: var(--bg-primary);
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
          padding: 0.6rem 1.25rem;
          font-size: 0.9rem;
          font-weight: 600;
          border-radius: var(--radius-full);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .filter-btn:hover {
          color: var(--accent);
          border-color: var(--accent);
          background-color: var(--accent-light);
        }
        .filter-btn.active {
          background-color: var(--accent);
          color: #ffffff;
          border-color: var(--accent);
          box-shadow: 0 4px 10px var(--accent-light);
        }
        
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .project-card {
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-normal);
          display: flex;
          flex-direction: column;
        }
        .project-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: var(--accent);
        }
        .project-card-image-wrapper {
          width: 100%;
          height: 200px;
          position: relative;
          overflow: hidden;
          background-color: var(--bg-secondary);
        }
        .project-card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }
        .project-card:hover .project-card-image {
          transform: scale(1.08);
        }
        .project-card-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(15, 23, 42, 0.4);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity var(--transition-normal);
        }
        .project-card-image-wrapper:hover .project-card-overlay {
          opacity: 1;
        }
        .project-overlay-btn {
          background-color: #ffffff;
          color: #0f172a;
          border: none;
          padding: 0.75rem 1.25rem;
          font-weight: 700;
          font-size: 0.9rem;
          border-radius: var(--radius-md);
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          transition: all var(--transition-fast);
          box-shadow: var(--shadow-md);
        }
        .project-overlay-btn:hover {
          background-color: var(--accent);
          color: #ffffff;
          transform: scale(1.05);
        }
        .project-card-info {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          gap: 0.75rem;
        }
        .project-card-category {
          color: var(--accent);
          font-weight: 700;
          text-transform: uppercase;
          font-size: 0.75rem;
          letter-spacing: 0.05em;
        }
        .project-card-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .project-card-desc {
          font-size: 0.925rem;
          color: var(--text-secondary);
          line-height: 1.6;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex-grow: 1;
        }
        .project-card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
          margin-top: 0.5rem;
        }
        .project-tag {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          padding: 0.15rem 0.5rem;
          border-radius: var(--radius-full);
        }
        .project-tag-more {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent);
          padding: 0.15rem 0.3rem;
        }

        @media (max-width: 1024px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
          .projects-filters {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </section>
  );
};
