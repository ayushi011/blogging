
import React from 'react';
import { Link } from 'react-router-dom';
import { FaLightbulb, FaUsers, FaRocket, FaTwitter, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const About = () => {
    return (
        <div className="container about-page">
            <section className="hero">
                <div className="hero-overlay" />
                <div className="hero-inner">
                    <h1>Welcome to <span className="gradient-text">LIFE HACKER</span></h1>
                    <p className="lead">Simple, practical tips to help you live smarter, not harder — written by people who actually use them.</p>
                    <div className="hero-actions">
                        <Link className="btn btn-primary" to="/create">Share a Life Hack</Link>
                        <Link className="btn btn-ghost" to="/blogs">Explore Posts</Link>
                    </div>
                </div>
            </section>

            <section className="profile card">
                <div className="avatar">
                    <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" alt="Ayushi" />
                </div>
                <div className="profile-content">
                    <h2>Hi, I'm <strong>Ayushi</strong></h2>
                    <p className="intro">Developer, life-hack enthusiast and creator of LIFE HACKER. I write simple, actionable posts that help you save time, be more mindful, and get things done.</p>

                    <div className="badge-list">
                        <span className="skill">React</span>
                        <span className="skill">Productivity</span>
                        <span className="skill">Wellness</span>
                        <span className="skill">UI/UX</span>
                    </div>

                    <p className="purpose"><strong>Purpose:</strong> Create a welcoming space to share bite-sized tips, routines, and ideas that improve everyday life.</p>

                    <div className="contact">
                        <a href="mailto:ayushi@example.com" aria-label="Email"><FaEnvelope /> ayushi@example.com</a>
                        <div className="socials">
                            <a href="https://twitter.com/yourhandle" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaTwitter /></a>
                            <a href="https://github.com/yourhandle" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
                            <a href="https://www.linkedin.com/in/yourhandle" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="features">
                <div className="card feature">
                    <FaLightbulb className="feature-icon" />
                    <h3>Practical Tips</h3>
                    <p>Quick, digestible ideas that are easy to apply to your daily routines.</p>
                </div>
                <div className="card feature">
                    <FaUsers className="feature-icon" />
                    <h3>Community Driven</h3>
                    <p>Read and share real-life hacks from people across different backgrounds.</p>
                </div>
                <div className="card feature">
                    <FaRocket className="feature-icon" />
                    <h3>Grow & Improve</h3>
                    <p>Discover new ways to be more productive, creative, and mindful.</p>
                </div>
            </section>

            <section className="contact-cta card">
                <div>
                    <h2>Want to contribute?</h2>
                    <p>We welcome your ideas — no long essays required. Start by sharing a quick tip or story.</p>
                </div>
                <div className="cta-actions">
                    <Link to="/create" className="btn btn-primary">Create a Post</Link>
                </div>
            </section>

            <style>{`
        .about-page {
          padding: 3.5rem 20px;
        }
        .hero {
          position: relative;
          background-image: url('https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1600&q=80');
          background-size: cover;
          background-position: center;
          padding: 4rem 2rem;
          border-radius: 12px;
          color: white;
          text-align: center;
          margin-bottom: 2.5rem;
          overflow: hidden;
        }
        .hero-overlay { position:absolute; inset:0; background: rgba(10,11,13,0.45); mix-blend-mode: multiply; }
        .hero-inner { position: relative; z-index: 2; }
        .hero-inner h1 { font-size: 2.6rem; margin-bottom: 0.5rem; }
        .lead { color: rgba(255,255,255,0.9); font-size: 1.1rem; margin-bottom: 1.25rem; }
        .hero-actions { display:flex; gap: 1rem; justify-content:center; }

        .profile { display:flex; gap:1.5rem; align-items:center; margin-bottom:1.75rem; padding:1.25rem; }
        .avatar img { width:120px; height:120px; object-fit:cover; border-radius:60px; border:4px solid var(--bg); }
        .profile-content h2 { margin:0 0 0.5rem 0; }
        .intro { color: var(--text-muted); margin-bottom:0.75rem; }
        .badge-list { display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.75rem; }
        .skill { background: rgba(99,102,241,0.08); color:var(--primary); padding:4px 10px; border-radius:10px; font-weight:600; }
        .purpose { color: var(--text-muted); margin-top:0.5rem; }
        .contact { display:flex; gap:1rem; align-items:center; margin-top:0.75rem; }
        .contact a { color: var(--primary); display:inline-flex; gap:0.5rem; align-items:center; }
        .socials a { color: var(--text-muted); margin-left:0.5rem; font-size:1.1rem; }
        .socials a:hover { color: var(--primary); }

        .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.25rem; margin-bottom: 2rem; }
        .feature { padding: 1.5rem; text-align:center; }
        .feature-icon { font-size: 1.6rem; color: var(--primary); margin-bottom: 0.5rem; }

        .contact-cta { display:flex; justify-content:space-between; align-items:center; gap: 1rem; padding: 1.25rem; }
        .contact-cta h2 { margin: 0 0 0.5rem 0; }
        .contact-cta p { color: var(--text-muted); margin:0; }
        .cta-actions { margin-left:auto; }

        @media (max-width: 700px) {
          .profile { flex-direction: column; align-items: flex-start; }
          .avatar img { width:90px; height:90px; border-radius:45px; }
          .cta-actions { width:100%; }
        }
      `}</style>
        </div>
    );
};

export default About;
