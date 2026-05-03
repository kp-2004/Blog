import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      background: 'rgba(0, 0, 0, 0.4)',
      backdropFilter: 'blur(10px)',
      borderTop: '1px solid rgba(255, 0, 204, 0.2)',
      padding: '3rem 5% 1rem',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        <div>
          <h3 style={{
            fontSize: '1.5rem',
            marginBottom: '1rem',
            background: 'linear-gradient(135deg, #ff00cc, #3333ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            BlogHub
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.7)' }}>
            Share your stories with the world. Join our community of writers and readers.
          </p>
        </div>
        
        <div>
          <h4 style={{ marginBottom: '1rem' }}>Quick Links</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <Link to="/" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Home</Link>
            <Link to="/blogs" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Blogs</Link>
            <Link to="/dashboard" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>Dashboard</Link>
          </div>
        </div>
        
        <div>
          <h4 style={{ marginBottom: '1rem' }}>Follow Us</h4>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {['Twitter', 'Facebook', 'Instagram', 'LinkedIn'].map(social => (
              <a key={social} href="#" style={{
                color: 'rgba(255,255,255,0.7)',
                textDecoration: 'none',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#ff00cc'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}>
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
      
      <div style={{
        textAlign: 'center',
        paddingTop: '2rem',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        color: 'rgba(255,255,255,0.5)'
      }}>
        <p>&copy; 2024 BlogHub. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;