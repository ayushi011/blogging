
import React, { useState, useEffect } from 'react';
import BlogCard from '../components/BlogCard';
import { getBlogs } from '../services/blogService';
import { FaSearch, FaFilter } from 'react-icons/fa';

const BlogList = () => {
    const [blogs, setBlogs] = useState([]);
    const [filteredBlogs, setFilteredBlogs] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('All');

    useEffect(() => {
        const allBlogs = getBlogs();
        setBlogs(allBlogs);
        setFilteredBlogs(allBlogs);
    }, []);

    useEffect(() => {
        let result = blogs;

        // Filter by Category
        if (category !== 'All') {
            result = result.filter(blog => blog.category === category);
        }

        // Filter by Search Term
        if (searchTerm) {
            result = result.filter(blog =>
                blog.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredBlogs(result);
    }, [searchTerm, category, blogs]);

    const categories = ['All', 'Tech', 'Lifestyle', 'Education'];

    return (
        <div className="container blog-list-page">
            <header className="page-header">
                <h1>All Blogs</h1>
                <p>Explore ideas and stories on various topics.</p>
            </header>

            <div className="controls">
                <div className="search-bar">
                    <FaSearch className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search blogs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="filter-controls">
                    <FaFilter className="filter-icon" />
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </div>

            {filteredBlogs.length > 0 ? (
                <div className="blog-grid">
                    {filteredBlogs.map(blog => (
                        <BlogCard key={blog.id} blog={blog} />
                    ))}
                </div>
            ) : (
                <div className="no-results">
                    <p>No blogs found matching your criteria.</p>
                </div>
            )}

            <style>{`
        .blog-list-page {
          padding-top: 2rem;
          padding-bottom: 4rem;
        }
        .page-header {
          text-align: center;
          margin-bottom: 3rem;
        }
        .page-header h1 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }
        .controls {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
          background: var(--bg-card);
          padding: 1rem;
          border-radius: 12px;
          border: 1px solid var(--glass-border);
        }
        .search-bar {
          position: relative;
          flex: 1;
          min-width: 250px;
        }
        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }
        .search-bar input {
          margin-bottom: 0;
          padding-left: 2.5rem;
        }
        .filter-controls {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .filter-controls select {
          margin-bottom: 0;
          width: 150px;
          cursor: pointer;
        }
        .filter-icon {
          color: var(--text-muted);
        }
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        .no-results {
          text-align: center;
          padding: 3rem;
          color: var(--text-muted);
          font-size: 1.2rem;
        }
      `}</style>
        </div>
    );
};

export default BlogList;
