
import React from 'react';
import { FaTwitter, FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa';

// Replace these with your real profile URLs
const socialLinks = {
  twitter: 'https://twitter.com/yourhandle',
  github: 'https://github.com/yourhandle',
  linkedin: 'https://www.linkedin.com/in/yourhandle',
  instagram: 'https://instagram.com/yourhandle',
  email: 'mailto:you@example.com',
};

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <h3>LIFE HACKER</h3>
                    <p>Share practical tips and life-improving ideas with the world.</p>
                </div>

                <div className="social-block">
                  <div className="follow">Follow</div>
                  <div className="social-links">
                    <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" title="Twitter" aria-label="Twitter"><FaTwitter /></a>
                    <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub"><FaGithub /></a>
                    <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn"><FaLinkedin /></a>
                    <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" title="Instagram" aria-label="Instagram"><FaInstagram /></a>
                    <a href={socialLinks.email} title="Email" aria-label="Email"><FaEnvelope /></a>
                  </div>
                </div>

                <div className="copyright">
                    &copy; {new Date().getFullYear()} LIFE HACKER. All rights reserved.
                </div>
            </div>
            <style>{`
        .footer {
          margin-top: 3.5rem;
          padding: 2.5rem 0;
          background: var(--bg-card);
          border-top: 1px solid var(--glass-border);
        }
        .footer-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 1rem;
        }
        .footer-brand h3 {
          font-size: 1.25rem;
          margin-bottom: 0.25rem;
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .footer-brand p { color: var(--text-muted); }
        .social-block { display:flex; align-items:center; gap: 1rem; }
        .follow { font-size:0.9rem; color:var(--text-muted); }
        .social-links { display:flex; gap: 1rem; }
        .social-links a { color: var(--text-muted); font-size: 1.2rem; display:inline-flex; align-items:center; justify-content:center; transition: all 180ms ease; }
        .social-links a:hover { color: var(--primary); transform: translateY(-4px) scale(1.03); }
        .copyright { margin-top: 0.75rem; font-size: 0.875rem; color: var(--text-muted); opacity: 0.8; }
      `}</style>
        </footer>
    );
};

export default Footer;
