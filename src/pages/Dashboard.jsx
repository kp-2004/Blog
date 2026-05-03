import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import BlogCard from '../components/Blog/BlogCard';
import LoadingSkeleton from '../components/UI/LoadingSkeleton';

const Dashboard = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchUserBlogs();
  }, []);

  const fetchUserBlogs = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/blogs', {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Filter blogs by current user
      const userBlogs = response.data.filter(blog => blog.author === user?._id);
      setBlogs(userBlogs);
    } catch (error) {
      console.error('Error fetching blogs:', error);
      toast.error('Failed to load your blogs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/blogs/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Blog deleted successfully');
        fetchUserBlogs();
      } catch (error) {
        console.error('Delete error:', error);
        toast.error('Failed to delete blog');
      }
    }
  };

  return (
    <div style={{ padding: '100px 5% 60px', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '40px',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h1 style={{
            fontSize: '2.5rem',
            marginBottom: '10px',
            background: 'linear-gradient(135deg, #ff00cc, #3333ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            My Dashboard
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)' }}>
            Welcome back, {user?.name}! Manage your blogs here.
          </p>
        </div>
        
        <Link to="/create-blog">
          <button className="btn-gradient">
            + Create New Blog
          </button>
        </Link>
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
        gap: '30px'
      }}>
        {loading ? (
          <>
            <LoadingSkeleton />
            <LoadingSkeleton />
            <LoadingSkeleton />
          </>
        ) : blogs.length > 0 ? (
          blogs.map(blog => (
            <div key={blog._id} style={{ position: 'relative' }}>
              <BlogCard blog={blog} />
              <div style={{
                display: 'flex',
                gap: '10px',
                marginTop: '15px',
                justifyContent: 'flex-end'
              }}>
                <Link to={`/edit-blog/${blog._id}`}>
                  <button style={{
                    background: 'rgba(51,51,255,0.3)',
                    border: 'none',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(51,51,255,0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(51,51,255,0.3)';
                  }}>
                    Edit
                  </button>
                </Link>
                <button
                  onClick={() => handleDelete(blog._id)}
                  style={{
                    background: 'rgba(255,0,102,0.3)',
                    border: 'none',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,0,102,0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,0,102,0.3)';
                  }}>
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="glass-card" style={{
            gridColumn: '1/-1',
            textAlign: 'center',
            padding: '60px'
          }}>
            <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>
              You haven't created any blogs yet.
            </p>
            <Link to="/create-blog">
              <button className="btn-gradient">
                Create Your First Blog
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;