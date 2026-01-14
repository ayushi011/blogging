
import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getBlogById, deleteBlog, addLike, addComment } from '../services/blogService';
import { FaUser, FaCalendar, FaArrowLeft, FaEdit, FaTrash, FaHeart } from 'react-icons/fa';

const BlogDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [blog, setBlog] = useState(null);
    const [likes, setLikes] = useState(0);
    const [comments, setComments] = useState([]);
    const [commentForm, setCommentForm] = useState({ author: '', text: '' });

    useEffect(() => {
        const foundBlog = getBlogById(id);
        if (foundBlog) {
            setBlog(foundBlog);
            setLikes(foundBlog.likes || 0);
            setComments(foundBlog.comments || []);
        } else {
            navigate('/blogs');
        }
    }, [id, navigate]);

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this blog?')) {
            deleteBlog(id);
            navigate('/blogs');
        }
    };

    const handleLike = () => {
        const newCount = addLike(id);
        if (newCount !== null) setLikes(newCount);
    };

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        if (!commentForm.author.trim() || !commentForm.text.trim()) return;
        const added = addComment(id, { author: commentForm.author.trim(), text: commentForm.text.trim() });
        if (added) {
            setComments(prev => [...prev, added]);
            setCommentForm({ author: '', text: '' });
        }
    };

    if (!blog) return <div className="loading">Loading...</div>;

    return (
        <div className="container blog-details-page">
            <Link to="/blogs" className="back-link">
                <FaArrowLeft /> Back to Blogs
            </Link>

            <article className="blog-article">
                <div className="article-header">
                    <span className="category-badge">{blog.category}</span>
                    <h1 className="article-title">{blog.title}</h1>
                    <div className="article-meta">
                        <span><FaUser /> {blog.author}</span>
                        <span><FaCalendar /> {blog.date}</span>
                    </div>
                </div>

                <div className="article-image">
                    <img src={blog.image} alt={blog.title} />
                </div>

                <div className="article-content">
                    {blog.content.split('\n').map((para, index) => (
                        para ? <p key={index}>{para}</p> : <br key={index} />
                    ))}
                </div>

                <div className="article-actions">
                    <div className="like-block">
                      <button onClick={handleLike} className="btn btn-like"><FaHeart /> Like</button>
                      <span className="like-count">{likes} {likes === 1 ? 'like' : 'likes'}</span>
                    </div>
                    <div style={{flex:1}} />
                    <Link to={`/edit/${blog.id}`} className="btn btn-outline actions-btn">
                        <FaEdit /> Edit Blog
                    </Link>
                    <button onClick={handleDelete} className="btn btn-danger actions-btn">
                        <FaTrash /> Delete Blog
                    </button>
                </div>

                <div className="comments-section">
                    <h3>Comments ({comments.length})</h3>

                    <ul className="comments-list">
                        {comments.length === 0 && <li className="muted">No comments yet — be the first to share!</li>}
                        {comments.map(c => (
                            <li key={c.id} className="comment">
                                <div className="comment-meta"><strong>{c.author}</strong> <span className="comment-date">{c.date}</span></div>
                                <div className="comment-body">{c.text}</div>
                            </li>
                        ))}
                    </ul>

                    <form className="comment-form" onSubmit={handleCommentSubmit}>
                        <input type="text" placeholder="Your name" value={commentForm.author} onChange={(e) => setCommentForm({...commentForm, author: e.target.value})} />
                        <textarea rows="3" placeholder="Write a comment..." value={commentForm.text} onChange={(e) => setCommentForm({...commentForm, text: e.target.value})} />
                        <div className="comment-actions">
                            <button className="btn btn-primary" type="submit">Post Comment</button>
                        </div>
                    </form>
                </div>

            </article>

            <style>{`
        .blog-details-page {
          padding-top: 2rem;
          padding-bottom: 4rem;
          max-width: 800px;
        }
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-muted);
          margin-bottom: 2rem;
          font-weight: 500;
        }
        .back-link:hover {
          color: var(--primary);
        }
        .article-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        .category-badge {
          display: inline-block;
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary);
          padding: 6px 16px;
          border-radius: 20px;
          font-weight: 600;
          margin-bottom: 1rem;
        }
        .article-title {
          font-size: clamp(2rem, 5vw, 3rem);
          line-height: 1.2;
          margin-bottom: 1rem;
        }
        .article-meta {
          display: flex;
          justify-content: center;
          gap: 2rem;
          color: var(--text-muted);
        }
        .article-meta span {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .article-image {
          width: 100%;
          height: 400px;
          border-radius: 16px;
          overflow: hidden;
          margin-bottom: 3rem;
        }
        .article-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .article-content {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #cbd5e1;
        }
        .article-content p {
          margin-bottom: 1.5rem;
        }
        .article-actions {
          margin-top: 2rem;
          padding-top: 1.25rem;
          border-top: 1px solid var(--glass-border);
          display: flex;
          gap: 1rem;
          align-items: center;
        }
        .like-block { display:flex; align-items:center; gap:0.75rem; }
        .btn-like { display:flex; align-items:center; gap:0.5rem; }
        .like-count { color: var(--text-muted); font-size: 0.95rem; }
        .actions-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .btn-danger {
          background: transparent;
          border: 2px solid var(--secondary);
          color: var(--secondary);
        }
        .btn-danger:hover {
          background: var(--secondary);
          color: white;
        }
        .comments-section { margin-top: 2.5rem; }
        .comments-list { list-style:none; padding:0; margin:0 0 1rem 0; }
        .comment { padding: 0.75rem 0; border-bottom: 1px solid var(--glass-border); }
        .comment-meta { color: var(--text-muted); font-size: 0.9rem; display:flex; gap:0.5rem; align-items:center; }
        .comment-date { color: var(--text-muted); opacity:0.8; font-size:0.85rem; }
        .comment-body { margin-top: 0.5rem; color: var(--text-main); }
        .comment-form input, .comment-form textarea { width:100%; margin-bottom:0.75rem; padding:0.75rem; border-radius:8px; border:1px solid var(--glass-border); background:var(--bg-card); color:var(--text-main); }
        .comment-actions { display:flex; justify-content:flex-end; }
      `}</style>
        </div>
    );
};

export default BlogDetails;
