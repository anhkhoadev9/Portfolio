import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Download } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  toggleTheme: () => void;
  profileName: string;
  resumeUrl: string;
}

export const Navbar: React.FC<NavbarProps> = ({ theme, toggleTheme, profileName, resumeUrl }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Giới thiệu', href: '#about' },
    { name: 'Dự án', href: '#projects' },
    { name: 'Bài viết', href: '#blog' },
    { name: 'Liên hệ', href: '#contact' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="navbar-logo">
          {profileName}
        </a>

        {/* Desktop Menu */}
        <div className="navbar-menu-desktop">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="navbar-link">
              {link.name}
            </a>
          ))}
          
          <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <a href={resumeUrl} download="HuynhAnhKhoa-Resume.pdf" className="btn btn-primary btn-sm btn-resume">
            <Download size={16} />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile menu toggler */}
        <div className="navbar-mobile-actions">
          <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="menu-toggle-btn" aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`navbar-menu-mobile ${isOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="navbar-link-mobile"
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <a
          href={resumeUrl}
          download="HuynhAnhKhoa-Resume.pdf"
          className="btn btn-primary btn-resume-mobile"
          onClick={() => setIsOpen(false)}
        >
          <Download size={18} />
          <span>Tải Resume CV</span>
        </a>
      </div>

      {/* Custom Styles for Navbar to inject in index.css later or keep here inline/modular */}
      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 70px;
          z-index: 1000;
          display: flex;
          align-items: center;
          background-color: transparent;
          border-bottom: 1px solid transparent;
          transition: all var(--transition-normal);
        }
        .navbar-scrolled {
          background-color: var(--bg-primary);
          border-bottom: 1px solid var(--border-color);
          box-shadow: var(--shadow-sm);
          height: 60px;
          backdrop-filter: blur(12px);
          background-color: rgba(255, 255, 255, 0.8);
        }
        [data-theme="dark"] .navbar-scrolled {
          background-color: rgba(11, 15, 25, 0.8);
        }
        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }
        .navbar-logo {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.02em;
        }
        .navbar-menu-desktop {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .navbar-link {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
        .navbar-link:hover {
          color: var(--accent);
        }
        .theme-toggle-btn {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.5rem;
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
        }
        .theme-toggle-btn:hover {
          background-color: var(--bg-secondary);
          color: var(--accent);
        }
        .btn-resume {
          padding: 0.5rem 1rem;
          font-size: 0.875rem;
        }
        .navbar-mobile-actions {
          display: none;
          gap: 0.5rem;
          align-items: center;
        }
        .menu-toggle-btn {
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 0.5rem;
        }
        .navbar-menu-mobile {
          position: fixed;
          top: 70px;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: var(--bg-primary);
          display: flex;
          flex-direction: column;
          padding: 2rem;
          gap: 1.5rem;
          transform: translateX(100%);
          transition: transform var(--transition-normal);
          z-index: 999;
          border-top: 1px solid var(--border-color);
        }
        .navbar-menu-mobile.open {
          transform: translateX(0);
        }
        .navbar-link-mobile {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-secondary);
          padding: 0.5rem 0;
          border-bottom: 1px solid var(--border-color);
        }
        .btn-resume-mobile {
          margin-top: 1rem;
          width: 100%;
        }

        @media (max-width: 768px) {
          .navbar-menu-desktop {
            display: none;
          }
          .navbar-mobile-actions {
            display: flex;
          }
        }
      `}</style>
    </nav>
  );
};
