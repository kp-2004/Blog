import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AdminBlogForm = ({ blog, onClose }) => {
  const [formData, setFormData] = useState({
    title: blog?.title || '',
    description: blog?.description || '',
    image: blog?.image || '',
    category: blog?.category || 'General'
  });
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(blog?.image || '');

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:5000/api/admin/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });
      
      setFormData({ ...formData, image: response.data.url });
      setPreview(response.data.url);
      toast.success('Image uploaded successfully');
    } catch (error) {
      toast.error('Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.image) {
      toast.error('Please fill all fields');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const url = blog 
        ? `http://localhost:5000/api/admin/blogs/${blog._id}`
        : 'http://localhost:5000/api/admin/blogs';
      
      const method = blog ? 'put' : 'post';
      
      await axios[method](url, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success(blog ? 'Blog updated successfully' : 'Blog created successfully');
      onClose();
    } catch (error) {
      toast.error('Failed to save blog');
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.8)',
      backdropFilter: 'blur(10px)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }} onClick={onClose}>
      <div className="glass-card" style={{
        maxWidth: '600px',
        width: '100%',
        padding: '30px',
        maxHeight: '90vh',
        overflowY: 'auto'
      }} onClick={(e) => e.stopPropagation()}>
        <h2 style={{ marginBottom: '20px' }}>
          {blog ? 'Edit Blog' : 'Create New Blog'}
        </h2>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Title</label>
            <input
              type="text"
              className="input-modern"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Description</label>
            <textarea
              className="input-modern"
              rows="6"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Category</label>
            <select
              className="input-modern"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              <option value="General">General</option>
              <option value="Technology">Technology</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Travel">Travel</option>
              <option value="Food">Food</option>
              <option value="Business">Business</option>
              <option value="Health">Health</option>
            </select>
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="input-modern"
              disabled={uploading}
            />
            {uploading && <p style={{ marginTop: '8px' }}>Uploading...</p>}
            {preview && (
              <div style={{ marginTop: '15px' }}>
                <img src={preview} alt="Preview" style={{
                  maxWidth: '100%',
                  maxHeight: '200px',
                  borderRadius: '12px'
                }} />
              </div>
            )}
          </div>
          
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: 'white',
                padding: '10px 24px',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-gradient"
              disabled={uploading}
            >
              {blog ? 'Update' : 'Create'} Blog
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminBlogForm;