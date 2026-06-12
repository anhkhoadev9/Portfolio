import { useState } from 'react';
import type { BlogPost } from '../types';
import { BlogModal } from './BlogModal';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

interface BlogProps {
  posts: BlogPost[];
}

export const Blog: React.FC<BlogProps> = ({ posts }) => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="blog section section-secondary">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Chia sẻ</span>
          <h2 className="section-title">Bài Viết Kỹ Thuật</h2>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid-3 blog-grid">
          {posts.map((post) => (
            <article key={post.id} className="blog-card animate-fade-in" onClick={() => setSelectedPost(post)}>
              <div className="blog-card-header">
                <span className="blog-card-category">{post.category}</span>
                <span className="blog-card-readtime">
                  <Clock size={14} />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <div className="blog-card-body">
                <div className="blog-card-date">
                  <Calendar size={14} />
                  <span>{post.date}</span>
                </div>
                <h3 className="blog-card-title">{post.title}</h3>
                <p className="blog-card-excerpt">{post.excerpt}</p>
              </div>

              <div className="blog-card-footer">
                <button className="blog-read-btn">
                  <span>Đọc bài viết</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Render Blog Details Modal */}
      <BlogModal post={selectedPost} onClose={() => setSelectedPost(null)} />

      <style>{`
        .blog-grid {
          margin-top: 1rem;
        }
        .blog-card {
          background-color: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 2rem;
          cursor: pointer;
          transition: all var(--transition-normal);
          display: flex;
          flex-direction: column;
          height: 100%;
          box-shadow: var(--shadow-sm);
        }
        .blog-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: var(--accent);
        }
        .blog-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.25rem;
        }
        .blog-card-category {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent);
          background-color: var(--accent-light);
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .blog-card-readtime {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 500;
        }
        .blog-card-body {
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          gap: 0.75rem;
        }
        .blog-card-date {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 500;
        }
        .blog-card-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.35;
          /* Clamp to 2 lines */
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .blog-card-excerpt {
          font-size: 0.925rem;
          color: var(--text-secondary);
          line-height: 1.6;
          /* Clamp to 3 lines */
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex-grow: 1;
        }
        .blog-card-footer {
          margin-top: 1.5rem;
          padding-top: 1.25rem;
          border-top: 1px solid var(--border-color);
        }
        .blog-read-btn {
          background: none;
          border: none;
          color: var(--accent);
          font-weight: 700;
          font-size: 0.9rem;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          transition: transform var(--transition-fast);
          padding: 0;
        }
        .blog-card:hover .blog-read-btn {
          color: var(--accent-hover);
        }
        .blog-card:hover .blog-read-btn svg {
          transform: translateX(4px);
        }
        .blog-read-btn svg {
          transition: transform var(--transition-fast);
        }

        @media (max-width: 768px) {
          .blog-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};
