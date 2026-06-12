
import { useTheme } from './hooks/useTheme';
import { profileData, skillsData, projectsData, blogData } from './data/profileData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Blog } from './components/Blog';
import { Contact } from './components/Contact';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-container">
      {/* Sticky Navigation bar */}
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        profileName={profileData.name} 
        resumeUrl={profileData.resumeUrl} 
      />

      <main>
        {/* Hero Banner Section */}
        <Hero profile={profileData} />

        {/* Biography & Skills section */}
        <About profile={profileData} skills={skillsData} />

        {/* Portfolio Projects grid */}
        <Projects projects={projectsData} />

        {/* Blog Sharing space */}
        <Blog posts={blogData} />

        {/* Contact Form & details */}
        <Contact profile={profileData} />
      </main>

      {/* Footer Section */}
      <footer className="footer">
        <div className="container footer-container">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} {profileData.name}. Mọi quyền được bảo lưu.
          </p>
          <p className="footer-sub">
            Thiết kế và phát triển bằng React + TypeScript + Vite.
          </p>
        </div>
      </footer>

      <style>{`
        .app-container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        main {
          flex-grow: 1;
        }
        .footer {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          padding: 2.5rem 0;
          text-align: center;
          transition: background-color var(--transition-normal);
        }
        .footer-container {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .footer-copyright {
          font-weight: 600;
          color: var(--text-primary);
          font-size: 0.95rem;
        }
        .footer-sub {
          color: var(--text-muted);
          font-size: 0.85rem;
        }
      `}</style>
    </div>
  );
}

export default App;
