import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const CreateBlog = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    category: 'General'
  });
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const uploadData = new FormData();
    uploadData.append('image', file);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:5000/api/admin/upload', uploadData, {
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
      toast.error('Please fill all fields and upload an image');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/blogs', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success('Blog created successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Failed to create blog');
    }
  };

  return (
    <div style={{ padding: '100px 5% 60px', maxWidth: '800px', margin: '0 auto' }}>
      <div className="glass-card" style={{ padding: '40px' }}>
        <h1 style={{
          fontSize: '2rem',
          marginBottom: '10px',
          background: 'linear-gradient(135deg, #ff00cc, #3333ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Create New Blog
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '30px' }}>
          Share your story with the world
        </p>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Blog Title</label>
            <input
              type="text"
              className="input-modern"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter an amazing title"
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
            <label style={{ display: 'block', marginBottom: '8px' }}>Blog Content</label>
            <textarea
              className="input-modern"
              rows="10"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Write your amazing content here..."
              required
            />
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Featured Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="input-modern"
              disabled={uploading}
            />
            {uploading && <p style={{ marginTop: '8px', color: '#ff00cc' }}>Uploading...</p>}
            {preview && (
              <div style={{ marginTop: '15px' }}>
                <img src={preview} alt="Preview" style={{
                  maxWidth: '100%',
                  maxHeight: '300px',
                  borderRadius: '12px',
                  objectFit: 'cover'
                }} />
              </div>
            )}
          </div>
          
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: 'white',
                padding: '12px 24px',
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
              Publish Blog
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateBlog;