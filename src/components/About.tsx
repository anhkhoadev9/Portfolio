import type { Profile, SkillCategory } from '../types';

interface AboutProps {
  profile: Profile;
  skills: SkillCategory[];
}

export const About: React.FC<AboutProps> = ({ profile, skills }) => {
  return (
    <section id="about" className="about section section-secondary">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Thông tin</span>
          <h2 className="section-title">Về Bản Thân</h2>
        </div>

        {/* Bio Grid */}
        <div className="grid-2 about-grid">
          <div className="about-image-wrapper">
            <div className="about-image-card">
              <img src={profile.avatar} alt={profile.name} className="about-avatar" />
              <div className="about-image-decor"></div>
            </div>
          </div>

          <div className="about-info">
            <h3 className="about-info-title">Tôi là {profile.name}</h3>
            <p className="about-bio-text">{profile.bio}</p>
            <div className="about-details">
              <div className="detail-item">
                <span className="detail-label">Vị trí:</span>
                <span className="detail-val">{profile.role}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-val">
                  <a href={profile.socialLinks.email} className="detail-email-link">
                    {profile.socialLinks.email?.replace('mailto:', '')}
                  </a>
                </span>
              </div>
              {profile.phone && (
                <div className="detail-item">
                  <span className="detail-label">Số điện thoại:</span>
                  <span className="detail-val">
                    <a href={`tel:${profile.phone}`} className="detail-email-link">
                      {profile.phone}
                    </a>
                  </span>
                </div>
              )}
              {profile.location && (
                <div className="detail-item">
                  <span className="detail-label">Vị trí hiện tại:</span>
                  <span className="detail-val">{profile.location}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="about-skills">
          <h3 className="skills-section-title">Kỹ Năng Kỹ Thuật</h3>
          <div className="skills-grid">
            {skills.map((category, index) => (
              <div key={index} className="skill-category-card">
                <h4 className="skill-category-title">{category.category}</h4>
                <div className="skill-items-list">
                  {category.skills.map((skill, sIndex) => (
                    <div key={sIndex} className="skill-progress-wrapper">
                      <div className="skill-info-header">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-percent">{skill.level}%</span>
                      </div>
                      <div className="skill-progress-bar-bg">
                        <div 
                          className="skill-progress-bar-fill" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          margin-bottom: 5rem;
          align-items: center;
        }
        .about-image-wrapper {
          display: flex;
          justify-content: center;
          position: relative;
        }
        .about-image-card {
          position: relative;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          overflow: hidden;
          box-shadow: 0 0 0 6px var(--bg-secondary), 0 0 0 10px var(--accent), var(--shadow-lg);
          z-index: 2;
          flex-shrink: 0;
        }
        .about-avatar {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          display: block;
          transform: scale(1.05);
          transform-origin: top center;
        }
        .about-image-decor {
          position: absolute;
          top: -18px;
          left: -18px;
          right: -18px;
          bottom: -18px;
          border-radius: 50%;
          border: 3px dashed var(--accent);
          opacity: 0.4;
          z-index: 1;
          animation: spin-slow 18s linear infinite;
          pointer-events: none;
        }
        @keyframes spin-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .about-image-wrapper:hover .about-image-decor {
          opacity: 0.8;
          animation-duration: 6s;
        }
        .about-image-wrapper:hover .about-image-card {
          box-shadow: 0 0 0 6px var(--bg-secondary), 0 0 0 10px var(--accent), 0 8px 32px var(--accent-light);
        }
        .about-info {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .about-info-title {
          font-size: 1.75rem;
          font-weight: 700;
        }
        .about-bio-text {
          color: var(--text-secondary);
          font-size: 1.05rem;
          line-height: 1.7;
        }
        .about-details {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
          background-color: var(--bg-primary);
          padding: 1.5rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }
        .detail-item {
          display: flex;
          gap: 1rem;
          font-size: 0.95rem;
        }
        .detail-label {
          font-weight: 600;
          color: var(--text-muted);
          width: 130px;
          flex-shrink: 0;
        }
        .detail-val {
          color: var(--text-primary);
          font-weight: 500;
        }
        .detail-email-link {
          color: var(--accent);
        }
        .detail-email-link:hover {
          text-decoration: underline;
        }

        /* Skills Styles */
        .about-skills {
          margin-top: 4rem;
        }
        .skills-section-title {
          font-size: 1.75rem;
          font-weight: 700;
          text-align: center;
          margin-bottom: 3rem;
          position: relative;
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .skill-category-card {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 2rem;
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-normal);
        }
        .skill-category-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
          border-color: var(--accent);
        }
        .skill-category-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--accent);
          margin-bottom: 1.75rem;
          border-left: 4px solid var(--accent);
          padding-left: 0.75rem;
        }
        .skill-items-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .skill-progress-wrapper {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .skill-info-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          font-weight: 600;
        }
        .skill-name {
          color: var(--text-primary);
        }
        .skill-percent {
          color: var(--text-muted);
        }
        .skill-progress-bar-bg {
          height: 6px;
          background-color: var(--bg-secondary);
          border-radius: var(--radius-full);
          overflow: hidden;
        }
        .skill-progress-bar-fill {
          height: 100%;
          background-color: var(--accent);
          border-radius: var(--radius-full);
          transition: width 1s ease-in-out;
        }

        @media (max-width: 1024px) {
          .skills-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 768px) {
          .about-image-card {
            width: 240px;
            height: 240px;
          }
          .about-image-decor {
            top: -14px;
            left: -14px;
            right: -14px;
            bottom: -14px;
          }
          .skills-grid {
            grid-template-columns: 1fr;
          }
          .skill-category-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};
