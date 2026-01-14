
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { saveBlog, getBlogById } from '../services/blogService';

const CreateEditBlog = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        title: '',
        description: '', // Short description
        category: 'Tech',
        image: '',
        content: '',
        author: 'Admin' // Default author
    });

    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (isEditMode) {
            const blog = getBlogById(id);
            if (blog) {
                setFormData({
                    title: blog.title,
                    description: blog.excerpt,
                    category: blog.category,
                    image: blog.image,
                    content: blog.content,
                    author: blog.author
                });
            }
        }
    }, [id, isEditMode]);

    const validate = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = 'Title is required';
        if (!formData.description.trim()) newErrors.description = 'Description is required';
        if (!formData.content.trim()) newErrors.content = 'Content is required';
        if (!formData.image.trim()) newErrors.image = 'Image URL is required';
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        const blogData = {
            id: isEditMode ? id : null, // ID is handled by service for new blogs
            title: formData.title,
            excerpt: formData.description,
            category: formData.category,
            image: formData.image,
            content: formData.content,
            author: formData.author
        };

        saveBlog(blogData);
        navigate(isEditMode ? `/blogs/${id}` : '/blogs');
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error when user types
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: null });
        }
    };

    const categories = ['Tech', 'Lifestyle', 'Education'];

    return (
        <div className="container create-blog-page">
            <div className="form-container">
                <h1>{isEditMode ? 'Edit Blog' : 'Create New Blog'}</h1>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Blog Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter blog title"
                        />
                        {errors.title && <span className="error">{errors.title}</span>}
                    </div>

                    <div className="form-group">
                        <label>Short Description (Excerpt)</label>
                        <input
                            type="text"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Brief summary for the card"
                        />
                        {errors.description && <span className="error">{errors.description}</span>}
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Category</label>
                            <select name="category" value={formData.category} onChange={handleChange}>
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Image URL</label>
                            <input
                                type="text"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                placeholder="https://example.com/image.jpg"
                            />
                            {errors.image && <span className="error">{errors.image}</span>}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Content</label>
                        <textarea
                            name="content"
                            rows="10"
                            value={formData.content}
                            onChange={handleChange}
                            placeholder="Write your blog content here..."
                        ></textarea>
                        {errors.content && <span className="error">{errors.content}</span>}
                    </div>

                    <button type="submit" className="btn btn-primary submit-btn">
                        {isEditMode ? 'Update Blog' : 'Publish Blog'}
                    </button>
                </form>
            </div>

            <style>{`
        .create-blog-page {
          padding: 3rem 20px;
          display: flex;
          justify-content: center;
        }
        .form-container {
          background: var(--bg-card);
          padding: 2.5rem;
          border-radius: 16px;
          border: 1px solid var(--glass-border);
          width: 100%;
          max-width: 800px;
        }
        .form-container h1 {
          margin-bottom: 2rem;
          text-align: center;
        }
        .form-group {
          margin-bottom: 1.5rem;
        }
        .form-row {
          display: flex;
          gap: 1.5rem;
        }
        .form-row .form-group {
          flex: 1;
        }
        .error {
          color: var(--secondary);
          font-size: 0.85rem;
          margin-top: 5px;
          display: block;
        }
        .submit-btn {
          width: 100%;
          margin-top: 1rem;
        }
        @media (max-width: 600px) {
          .form-row {
            flex-direction: column;
            gap: 0;
          }
        }
      `}</style>
        </div>
    );
};

export default CreateEditBlog;
