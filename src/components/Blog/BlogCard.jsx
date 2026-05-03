import React from 'react';
import { useNavigate } from 'react-router-dom';

// Safe date formatter that handles invalid dates
const formatDate = (dateString) => {
  if (!dateString) return 'Recent';
  
  try {
    const date = new Date(dateString);
    // Check if date is valid
    if (isNaN(date.getTime())) {
      return 'Recent';
    }
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString(undefined, options);
  } catch (error) {
    return 'Recent';
  }
};

// Use a reliable placeholder image service
const PLACEHOLDER_IMAGE = 'https://placehold.co/400x240/2c1e4a/ff00cc?text=No+Image';

const BlogCard = ({ blog }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (blog && blog._id) {
      navigate(`/blog/${blog._id}`);
    }
  };

  if (!blog) return null;

  return (
    <div className="blog-card" onClick={handleClick} style={{ cursor: 'pointer' }}>
      <img 
        src={blog.image || PLACEHOLDER_IMAGE} 
        alt={blog.title || 'Blog post'}
        className="blog-card-image"
        onError={(e) => {
          e.target.src = PLACEHOLDER_IMAGE;
        }}
      />
      <div style={{ padding: '20px' }}>
        <div style={{
          display: 'inline-block',
          background: 'linear-gradient(135deg, #ff00cc, #3333ff)',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '0.85rem',
          marginBottom: '15px'
        }}>
          {blog.category || 'General'}
        </div>
        <h3 style={{
          fontSize: '1.5rem',
          marginBottom: '12px',
          lineHeight: 1.3
        }}>
          {blog.title || 'Untitled'}
        </h3>
        <p style={{
          color: 'rgba(255,255,255,0.7)',
          marginBottom: '15px',
          lineHeight: 1.6
        }}>
          {blog.description ? blog.description.substring(0, 120) : 'No description available'}...
        </p>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.9rem',
          color: 'rgba(255,255,255,0.6)'
        }}>
          <span>By {blog.authorName || 'Anonymous'}</span>
          <span>{formatDate(blog.createdAt)}</span>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;