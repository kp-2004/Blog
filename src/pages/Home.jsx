import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import BlogCard from '../components/Blog/BlogCard';
import LoadingSkeleton from '../components/UI/LoadingSkeleton';

const Home = () => {
  const [featuredBlogs, setFeaturedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/blogs');
      setFeaturedBlogs(response.data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in-up">
      {/* Hero Section */}
      <section style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(255,0,204,0.2) 0%, rgba(51,51,255,0) 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)'
        }} />
        
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '800px', padding: '0 20px' }}>
          <h1 style={{
            fontSize: 'clamp(3rem, 8vw, 5rem)',
            fontWeight: 800,
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #fff, #ff00cc, #3333ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Share Your Stories
          </h1>
          <p style={{
            fontSize: '1.2rem',
            marginBottom: '40px',
            color: 'rgba(255,255,255,0.8)',
            lineHeight: 1.6
          }}>
            Join our community of writers and readers. Create amazing content, 
            share your thoughts, and inspire others with your unique perspective.
          </p>
          <Link to="/blogs">
            <button className="btn-gradient">
              Start Reading →
            </button>
          </Link>
        </div>
      </section>

      {/* Featured Blogs */}
      <section style={{ padding: '80px 5%', maxWidth: '1400px', margin: '0 auto' }}>
        <h2 style={{
          fontSize: '2.5rem',
          marginBottom: '50px',
          textAlign: 'center',
          background: 'linear-gradient(135deg, #ff00cc, #3333ff)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Featured Stories
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '30px'
        }}>
          {loading ? (
            <>
              <LoadingSkeleton />
              <LoadingSkeleton />
              <LoadingSkeleton />
            </>
          ) : (
            featuredBlogs.map(blog => (
              <BlogCard key={blog._id} blog={blog} />
            ))
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section style={{ padding: '80px 5%', background: 'rgba(0,0,0,0.3)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            fontSize: '2.5rem',
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #ff00cc, #3333ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Explore Categories
          </h2>
          <p style={{ marginBottom: '50px', color: 'rgba(255,255,255,0.7)' }}>
            Find content that matches your interests
          </p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px'
          }}>
            {['Technology', 'Lifestyle', 'Travel', 'Food', 'Business', 'Health'].map(cat => (
              <div key={cat} className="glass-card" style={{
                padding: '30px 20px',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = '#ff00cc';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
              }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>{cat}</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)' }}>50+ articles</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section style={{ padding: '80px 5%' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '2.5rem',
            marginBottom: '50px',
            textAlign: 'center',
            background: 'linear-gradient(135deg, #ff00cc, #3333ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Why Choose Us?
          </h2>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px'
          }}>
            {[
              { icon: '✍️', title: 'Easy Writing', desc: 'Simple and intuitive editor to create amazing content' },
              { icon: '🚀', title: 'Fast Publishing', desc: 'Share your thoughts instantly with the world' },
              { icon: '💬', title: 'Engaged Community', desc: 'Connect with readers and fellow writers' },
              { icon: '🎨', title: 'Beautiful Design', desc: 'Premium design that makes your content shine' }
            ].map((benefit, idx) => (
              <div key={idx} className="glass-card" style={{
                padding: '30px',
                textAlign: 'center',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '20px' }}>{benefit.icon}</div>
                <h3 style={{ marginBottom: '15px' }}>{benefit.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)' }}>{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;