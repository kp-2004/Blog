import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    category: 'General'
  });
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlog();
  }, [id]);

  const fetchBlog = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/blogs/${id}`);
      const blog = response.data;
      
      // Check if user is authorized to edit
      if (blog.author !== user?._id && user?.role !== 'admin') {
        toast.error('You are not authorized to edit this blog');
        navigate('/dashboard');
        return;
      }
      
      setFormData({
        title: blog.title,
        description: blog.description,
        image: blog.image,
        category: blog.category || 'General'
      });
      setPreview(blog.image);
    } catch (error) {
      console.error('Error fetching blog:', error);
      toast.error('Failed to load blog');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check file size
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image size should be less than 5MB');
      return;
    }

    // Check file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    setUploading(true);
    const uploadData = new FormData();
    uploadData.append('image', file);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('http://localhost:5000/api/upload', uploadData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });
      
      setFormData({ ...formData, image: response.data.url });
      setPreview(response.data.url);
      toast.success('Image uploaded successfully');
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      toast.error('Please enter a title');
      return;
    }
    
    if (!formData.description.trim()) {
      toast.error('Please enter description');
      return;
    }
    
    if (!formData.image) {
      toast.error('Please upload an image');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/blogs/${id}`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      toast.success('Blog updated successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Update error:', error);
      toast.error(error.response?.data?.message || 'Failed to update blog');
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '100px 5%', textAlign: 'center' }}>
        <div className="skeleton" style={{ height: '400px', borderRadius: '20px' }} />
      </div>
    );
  }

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
          Edit Blog
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '30px' }}>
          Update your blog post
        </p>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '25px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px',
              fontWeight: '500',
              color: 'rgba(255,255,255,0.9)'
            }}>
              Blog Title *
            </label>
            <input
              type="text"
              className="input-modern"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Enter an amazing title"
              required
              style={{ fontSize: '1.1rem' }}
            />
          </div>
          
          <div style={{ marginBottom: '25px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px',
              fontWeight: '500',
              color: 'rgba(255,255,255,0.9)'
            }}>
              Category
            </label>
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
          
          <div style={{ marginBottom: '25px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px',
              fontWeight: '500',
              color: 'rgba(255,255,255,0.9)'
            }}>
              Blog Content *
            </label>
            <textarea
              className="input-modern"
              rows="12"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Write your amazing content here..."
              required
              style={{ 
                fontFamily: 'inherit',
                lineHeight: '1.6',
                resize: 'vertical'
              }}
            />
          </div>
          
          <div style={{ marginBottom: '25px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px',
              fontWeight: '500',
              color: 'rgba(255,255,255,0.9)'
            }}>
              Featured Image *
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="input-modern"
              disabled={uploading}
            />
            {uploading && (
              <p style={{ marginTop: '8px', color: '#ff00cc' }}>
                Uploading image...
              </p>
            )}
            {preview && (
              <div style={{ marginTop: '15px' }}>
                <img 
                  src={preview} 
                  alt="Preview" 
                  style={{
                    maxWidth: '100%',
                    maxHeight: '300px',
                    borderRadius: '12px',
                    objectFit: 'cover'
                  }} 
                />
                <button
                  type="button"
                  onClick={() => {
                    setPreview('');
                    setFormData({ ...formData, image: '' });
                  }}
                  style={{
                    marginTop: '10px',
                    background: 'rgba(255,0,102,0.3)',
                    border: 'none',
                    color: 'white',
                    padding: '5px 10px',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '0.85rem'
                  }}
                >
                  Remove Image
                </button>
              </div>
            )}
          </div>
          
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end', marginTop: '30px' }}>
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: 'white',
                padding: '12px 24px',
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
              Cancel
            </button>
            <button
              type="submit"
              className="btn-gradient"
              disabled={uploading}
              style={{
                padding: '12px 32px'
              }}
            >
              Update Blog
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBlog;