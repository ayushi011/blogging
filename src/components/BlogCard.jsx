
import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaCalendar, FaHeart } from 'react-icons/fa';

const BlogCard = ({ blog }) => {
    return (
        <div className="card blog-card">
            <div className="card-image">
                <img src={blog.image} alt={blog.title} loading="lazy" />
                <span className="category-tag">{blog.category}</span>
            </div>
            <div className="card-content">
                <div className="card-meta">
                    <span><FaUser className="icon" /> {blog.author}</span>
                    <span><FaCalendar className="icon" /> {blog.date}</span>
                    <span className="likes"><FaHeart className="icon" /> {blog.likes || 0}</span>
                </div>
                <h3 className="card-title">{blog.title}</h3>
                <p className="card-excerpt">{blog.excerpt}</p>
                <Link to={`/blogs/${blog.id}`} className="read-more">
                    Read More &rarr;
                </Link>
            </div>
            <style>{`
        .blog-card {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .card-image {
          height: 200px;
          overflow: hidden;
          position: relative;
        }
        .card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .blog-card:hover .card-image img {
          transform: scale(1.1);
        }
        .category-tag {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: var(--navbar-bg);
          backdrop-filter: blur(4px);
          color: var(--text-main);
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          border: 1px solid var(--glass-border);
        }
        .card-content {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .card-meta {
          display: flex;
          gap: 1rem;
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-bottom: 0.75rem;
        }
        .card-meta span {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .likes { margin-left: auto; color: var(--primary); font-weight:600; }
        .card-title {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
          line-height: 1.4;
          color: var(--text-main);
        }
        .card-excerpt {
          font-size: 0.95rem;
          color: var(--text-muted);
          margin-bottom: 1.5rem;
          flex: 1;
        }
        .read-more {
          color: var(--primary);
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }
        .read-more:hover {
          gap: 0.75rem;
        }
      `}</style>
        </div>
    );
};

export default BlogCard;
