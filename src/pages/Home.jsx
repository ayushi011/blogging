
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import { getBlogs } from '../services/blogService';

const Home = () => {
    const [latestBlogs, setLatestBlogs] = useState([]);

    useEffect(() => {
        const blogs = getBlogs();
        setLatestBlogs(blogs.slice(0, 3));
    }, []);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <h1 className="hero-title">
                        Welcome to <span className="gradient-text">LIFE HACKER</span>
                    </h1>
                    <p className="hero-subtitle">
                        Tips, tricks, and short reads to make everyday life smarter, simpler, and more enjoyable.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/blogs" className="btn btn-primary">Read Tips</Link>
                        <Link to="/create" className="btn btn-outline">Share a Hack</Link>
                    </div>
                </div>
            </section>

            {/* Latest Blogs Section */}
            <section className="latest-blogs container">
                <h2 className="section-title">Latest Posts</h2>
                <div className="blog-grid">
                    {latestBlogs.map(blog => (
                        <BlogCard key={blog.id} blog={blog} />
                    ))}
                </div>
                <div className="view-all-container">
                    <Link to="/blogs" className="btn btn-outline">View All Posts</Link>
                </div>
            </section>

            <style>{`
        .hero {
          min-height: 70vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          background-image: url('https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=1920&auto=format&fit=crop&ixlib=rb-4.0.3&s=6f287e62ad0f91993e2c57d6b6b2f7d3');
          background-size: cover;
          background-position: center;
          position: relative;
          padding: 4rem 0;
          color: var(--text-main);
        }
        .hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(15,23,42,0.5), rgba(15,23,42,0.6));
          z-index: 0;
        }
        .hero-content { position: relative; z-index: 1; }
        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          margin-bottom: 1.5rem;
          line-height: 1.2;
          color: white;
        }
        .hero-subtitle {
          font-size: 1.25rem;
          color: rgba(255,255,255,0.9);
          max-width: 700px;
          margin: 0 auto 2.5rem;
        }
        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 800;
          margin-bottom: 1.5rem;
          line-height: 1.2;
        }
        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--text-muted);
          max-width: 600px;
          margin: 0 auto 2.5rem;
        }
        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        .section-title {
          font-size: 2rem;
          margin: 4rem 0 2rem;
          position: relative;
          display: inline-block;
        }
        .section-title::after {
          content: '';
          position: absolute;
          width: 50%;
          height: 3px;
          bottom: -5px;
          left: 0;
          background: var(--primary-gradient);
        }
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }
        .view-all-container {
          text-align: center;
          margin-bottom: 4rem;
        }
      `}</style>
        </div>
    );
};

export default Home;
