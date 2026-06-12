import { useEffect } from 'react';
import { X, Calendar, Clock } from 'lucide-react';
import type { BlogPost } from '../types';
import ReactMarkdown from 'react-markdown';

interface BlogModalProps {
  post: BlogPost | null;
  onClose: () => void;
}

export const BlogModal: React.FC<BlogModalProps> = ({ post, onClose }) => {
  useEffect(() => {
    if (post) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [post]);

  if (!post) return null;

  return (
    <div className="blog-modal-overlay" onClick={onClose}>
      <div className="blog-modal-content animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <button className="blog-modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={24} />
        </button>

        <div className="blog-modal-header">
          <div className="blog-meta-tags">
            <span className="blog-category-tag">{post.category}</span>
          </div>
          <h2 className="blog-modal-title">{post.title}</h2>
          
          <div className="blog-meta-info">
            <span className="blog-meta-item">
              <Calendar size={15} />
              <span>{post.date}</span>
            </span>
            <span className="blog-meta-item">
              <Clock size={15} />
              <span>{post.readTime}</span>
            </span>
          </div>
        </div>

        <div className="blog-modal-body">
          <div className="markdown-content">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </div>
      </div>

      <style>{`
        .blog-modal-overlay {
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
        .blog-modal-content {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          width: 100%;
          max-width: 850px;
          height: 90vh;
          overflow-y: auto;
          position: relative;
          box-shadow: var(--shadow-xl);
          display: flex;
          flex-direction: column;
        }
        .blog-modal-close-btn {
          position: absolute;
          top: 2rem;
          right: 2rem;
          width: 40px;
          height: 40px;
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: all var(--transition-fast);
        }
        .blog-modal-close-btn:hover {
          color: var(--accent);
          border-color: var(--accent);
          transform: rotate(90deg);
        }
        .blog-modal-header {
          padding: 3.5rem 3.5rem 2rem 3.5rem;
          border-bottom: 1px solid var(--border-color);
          background-color: var(--bg-secondary);
        }
        .blog-category-tag {
          background-color: var(--accent-light);
          color: var(--accent);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 1rem;
          display: inline-block;
        }
        .blog-modal-title {
          font-size: 2.25rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.25;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }
        .blog-meta-info {
          display: flex;
          gap: 1.5rem;
          color: var(--text-muted);
          font-size: 0.875rem;
          font-weight: 500;
        }
        .blog-meta-item {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }
        .blog-modal-body {
          padding: 3.5rem;
          flex-grow: 1;
        }
        
        /* Markdown rendering custom styling */
        .markdown-content {
          color: var(--text-secondary);
          line-height: 1.8;
          font-size: 1.05rem;
        }
        .markdown-content p {
          margin-bottom: 1.5rem;
        }
        .markdown-content h1,
        .markdown-content h2,
        .markdown-content h3 {
          color: var(--text-primary);
          margin-top: 2rem;
          margin-bottom: 1rem;
          font-weight: 700;
        }
        .markdown-content h2 {
          font-size: 1.5rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.5rem;
        }
        .markdown-content ul,
        .markdown-content ol {
          margin-left: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .markdown-content li {
          margin-bottom: 0.5rem;
        }
        .markdown-content code {
          background-color: var(--bg-secondary);
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          font-family: monospace;
          font-size: 0.9em;
          color: var(--accent);
          border: 1px solid var(--border-color);
        }
        .markdown-content pre {
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1.25rem;
          overflow-x: auto;
          margin-bottom: 1.5rem;
        }
        .markdown-content pre code {
          background-color: transparent;
          border: none;
          padding: 0;
          color: var(--text-primary);
          font-size: 0.9rem;
        }
        .markdown-content blockquote {
          border-left: 4px solid var(--accent);
          padding-left: 1.25rem;
          font-style: italic;
          color: var(--text-muted);
          margin-bottom: 1.5rem;
        }

        @media (max-width: 768px) {
          .blog-modal-overlay {
            padding: 1rem;
          }
          .blog-modal-header {
            padding: 2.5rem 1.5rem 1.5rem 1.5rem;
          }
          .blog-modal-title {
            font-size: 1.75rem;
          }
          .blog-modal-body {
            padding: 1.5rem;
          }
          .blog-modal-close-btn {
            top: 1rem;
            right: 1rem;
          }
        }
      `}</style>
    </div>
  );
};
