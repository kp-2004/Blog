import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import AdminBlogForm from './AdminBlogForm';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalBlogs: 0, totalUsers: 0, recentBlogs: [] });
  const [blogs, setBlogs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    fetchBlogs();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(response.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    }
  };

  const fetchBlogs = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/admin/blogs', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBlogs(response.data);
    } catch (error) {
      toast.error('Failed to load blogs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/admin/blogs/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Blog deleted successfully');
        fetchBlogs();
        fetchDashboardData();
      } catch (error) {
        toast.error('Failed to delete blog');
      }
    }
  };

  const handleEdit = (blog) => {
    setEditingBlog(blog);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingBlog(null);
    fetchBlogs();
    fetchDashboardData();
  };

  if (loading) {
    return <div className="skeleton" style={{ height: '400px' }} />;
  }

  return (
    <div style={{ padding: '40px 5%', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <h1 style={{
          fontSize: '2.5rem',
          background: 'linear-gradient(135deg, #ff00cc, #3333ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Admin Dashboard
        </h1>
        <button 
          className="btn-gradient"
          onClick={() => setShowForm(true)}
        >
          + Create New Blog
        </button>
      </div>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        <div className="glass-card" style={{ padding: '25px' }}>
          <h3 style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '10px' }}>
            Total Blogs
          </h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalBlogs}</p>
        </div>
        <div className="glass-card" style={{ padding: '25px' }}>
          <h3 style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '10px' }}>
            Total Users
          </h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalUsers}</p>
        </div>
      </div>

      {/* Blogs Table */}
      <div className="glass-card" style={{ padding: '30px', overflowX: 'auto' }}>
        <h2 style={{ marginBottom: '20px' }}>All Blogs</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <th style={{ padding: '12px', textAlign: 'left' }}>Title</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Author</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Date</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map(blog => (
              <tr key={blog._id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '12px' }}>{blog.title}</td>
                <td style={{ padding: '12px' }}>{blog.authorName}</td>
                <td style={{ padding: '12px' }}>{new Date(blog.createdAt).toLocaleDateString()}</td>
                <td style={{ padding: '12px' }}>
                  <button
                    onClick={() => handleEdit(blog)}
                    style={{
                      background: 'rgba(51,51,255,0.3)',
                      border: 'none',
                      color: 'white',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      marginRight: '10px'
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(blog._id)}
                    style={{
                      background: 'rgba(255,0,102,0.3)',
                      border: 'none',
                      color: 'white',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Blog Form Modal */}
      {showForm && (
        <AdminBlogForm 
          blog={editingBlog}
          onClose={handleFormClose}
        />
      )}
    </div>
  );
};

export default AdminDashboard;