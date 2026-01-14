
import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaPenFancy, FaSun, FaMoon } from 'react-icons/fa';
import { ThemeContext } from '../context/ThemeContext';

const Navbar = () => {
    const location = useLocation();
    const { theme, toggleTheme } = useContext(ThemeContext);

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="logo">
                    <FaPenFancy className="logo-icon" />
                    <span className="gradient-text">LIFE HACKER</span>
                </Link>

                <ul className="nav-links">
                    <li>
                        <Link to="/" className={isActive('/')}>Home</Link>
                    </li>
                    <li>
                        <Link to="/blogs" className={isActive('/blogs')}>All Blogs</Link>
                    </li>
                    <li>
                        <Link to="/create" className={isActive('/create')}>Create Blog</Link>
                    </li>
                    <li>
                        <Link to="/about" className={isActive('/about')}>About</Link>
                    </li>
                </ul>

                {/* Theme toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <button className="btn btn-outline" onClick={toggleTheme} aria-label="Toggle theme">
                    {theme === 'dark' ? <FaSun /> : <FaMoon />}
                  </button>
                </div>

            </div>
            <style>{`
        .navbar {
          background: var(--navbar-bg);
          backdrop-filter: blur(12px);
          position: sticky;
          top: 0;
          z-index: 1000;
          border-bottom: 1px solid var(--glass-border);
          padding: 1rem 0;
        }
        .navbar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .logo-icon {
          color: var(--secondary);
        }
        .nav-links {
          display: flex;
          gap: 2rem;
        }
        .nav-links a {
          font-weight: 500;
          color: var(--text-muted);
          position: relative;
        }
        .nav-links a:hover, .nav-links a.active {
          color: var(--text-main);
        }
        .nav-links a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background: var(--primary-gradient);
          transition: width 0.3s ease;
        }
        .nav-links a:hover::after, .nav-links a.active::after {
          width: 100%;
        }
        @media (max-width: 768px) {
          .nav-links {
            display: none; /* Mobile menu implementation usually requires state, skipping for brevity unless requested */
          }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
