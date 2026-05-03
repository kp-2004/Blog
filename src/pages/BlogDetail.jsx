import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import LoadingSkeleton from '../components/UI/LoadingSkeleton';

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/blogs/${id}`);
      setBlog(response.data);
    } catch (error) {
      console.error('Error fetching blog:', error);
      toast.error('Blog not found');
      navigate('/blogs');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Recent';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'Recent';
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    } catch (error) {
      return 'Recent';
    }
  };

  const PLACEHOLDER_IMAGE = 'https://placehold.co/800x500/2c1e4a/ff00cc?text=No+Image';

  if (loading) {
    return (
      <div style={{ padding: '100px 5%', maxWidth: '1000px', margin: '0 auto' }}>
        <LoadingSkeleton />
      </div>
    );
  }

  if (!blog) return null;

  return (
    <div style={{ padding: '100px 5% 60px', maxWidth: '1000px', margin: '0 auto' }}>
      <article className="glass-card" style={{ padding: '40px' }}>
        <h1 style={{
          fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
          marginBottom: '20px',
          lineHeight: 1.2,
          background: 'linear-gradient(135deg, #fff, #ff00cc, #3333ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          {blog.title}
        </h1>
        
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '30px',
          paddingBottom: '20px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          flexWrap: 'wrap',
          gap: '10px'
        }}>
          <div>
            <span style={{ color: '#ff00cc' }}>By {blog.authorName}</span>
            <span style={{ margin: '0 10px', color: 'rgba(255,255,255,0.5)' }}>•</span>
            <span style={{ color: 'rgba(255,255,255,0.7)' }}>{formatDate(blog.createdAt)}</span>
          </div>
          <div style={{
            background: 'linear-gradient(135deg, #ff00cc, #3333ff)',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '0.85rem'
          }}>
            {blog.category || 'General'}
          </div>
        </div>
        
        <img 
          src={blog.image || PLACEHOLDER_IMAGE} 
          alt={blog.title}
          style={{
            width: '100%',
            maxHeight: '500px',
            objectFit: 'cover',
            borderRadius: '15px',
            marginBottom: '30px'
          }}
          onError={(e) => {
            e.target.src = PLACEHOLDER_IMAGE;
          }}
        />
        
        <div style={{
          fontSize: '1.1rem',
          lineHeight: 1.8,
          color: 'rgba(255,255,255,0.9)'
        }}>
          {blog.description ? blog.description.split('\n').map((paragraph, idx) => (
            <p key={idx} style={{ marginBottom: '20px' }}>
              {paragraph}
            </p>
          )) : <p>No content available</p>}
        </div>
        
        <button
          onClick={() => navigate('/blogs')}
          style={{
            marginTop: '30px',
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            color: 'white',
            padding: '10px 24px',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
          }}
        >
          ← Back to Blogs
        </button>
      </article>
    </div>
  );
};

export default BlogDetail;