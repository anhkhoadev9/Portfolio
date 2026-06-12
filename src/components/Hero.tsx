import { Mail, ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './BrandIcons';
import type { Profile } from '../types';

interface HeroProps {
  profile: Profile;
}

export const Hero: React.FC<HeroProps> = ({ profile }) => {
  const socialIcons: Record<string, React.ReactNode> = {
    github: <GithubIcon size={22} />,
    linkedin: <LinkedinIcon size={22} />,
    email: <Mail size={22} />,
    twitter: <TwitterIcon size={22} />
  };

  return (
    <section className="hero section animate-fade-in">
      <div className="container">
        <div className="hero-content">
          <span className="hero-greeting">Xin chào, tôi là</span>
          <h1 className="hero-title">{profile.name}</h1>
          <h2 className="hero-role">{profile.role}</h2>
          <p className="hero-tagline">{profile.tagline}</p>
          
          <div className="hero-social-links">
            {Object.entries(profile.socialLinks).map(([key, url]) => {
              if (!url) return null;
              return (
                <a 
                  key={key} 
                  href={url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="social-icon-link"
                  aria-label={key}
                >
                  {socialIcons[key] || null}
                </a>
              );
            })}
          </div>

          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">
              <span>Xem dự án</span>
              <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Liên hệ
            </a>
          </div>
        </div>

        {/* Stats Section at the bottom */}
        <div className="hero-stats">
          {profile.stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .hero {
          min-height: 90vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          padding-top: 8rem;
          padding-bottom: 4rem;
        }
        .hero-content {
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }
        .hero-greeting {
          color: var(--accent);
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1.125rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 1rem;
          display: block;
        }
        .hero-title {
          font-size: 4rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: 0.5rem;
          color: var(--text-primary);
        }
        .hero-role {
          font-size: 2.25rem;
          font-weight: 700;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }
        .hero-tagline {
          font-size: 1.25rem;
          color: var(--text-muted);
          margin-bottom: 2rem;
          line-height: 1.6;
        }
        .hero-social-links {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
        }
        .social-icon-link {
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 46px;
          height: 46px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background-color: var(--bg-primary);
          transition: all var(--transition-fast);
        }
        .social-icon-link:hover {
          color: #ffffff;
          background-color: var(--accent);
          border-color: var(--accent);
          transform: translateY(-4px);
          box-shadow: 0 4px 12px var(--accent-light);
        }
        .hero-ctas {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 5rem;
        }
        .hero-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          width: 100%;
          max-width: 1000px;
          margin: 0 auto;
          border-top: 1px solid var(--border-color);
          padding-top: 3rem;
        }
        .stat-card {
          text-align: center;
          padding: 1.5rem;
          background-color: var(--bg-secondary);
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          transition: all var(--transition-normal);
        }
        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
          border-color: var(--accent);
        }
        .stat-value {
          display: block;
          font-family: var(--font-heading);
          font-size: 2.25rem;
          font-weight: 800;
          color: var(--accent);
          margin-bottom: 0.25rem;
        }
        .stat-label {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.75rem;
          }
          .hero-role {
            font-size: 1.75rem;
          }
          .hero-tagline {
            font-size: 1.125rem;
          }
          .hero-stats {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
            padding-top: 2rem;
          }
          .hero-ctas {
            flex-direction: column;
            gap: 0.75rem;
            align-items: stretch;
            max-width: 300px;
            margin: 0 auto 3rem auto;
          }
        }
      `}</style>
    </section>
  );
};
