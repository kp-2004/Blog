import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/blogs', label: 'Blogs' },
    ...(user ? [{ path: '/dashboard', label: 'Dashboard' }] : []),
    ...(user?.role === 'admin' ? [{ path: '/admin', label: 'Admin Panel' }] : []),
  ];

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '1rem 5%',
        transition: 'all 0.3s ease',
        background: scrolled 
          ? 'rgba(15, 12, 41, 0.95)' 
          : 'rgba(15, 12, 41, 0.8)',
        backdropFilter: 'blur(10px)',
        borderBottom: scrolled ? '1px solid rgba(255, 0, 204, 0.2)' : 'none'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Logo */}
          <Link to="/" style={{
            fontSize: '1.8rem',
            fontWeight: 'bold',
            textDecoration: 'none',
            background: 'linear-gradient(135deg, #fff, #ff00cc, #3333ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.5px'
          }}>
            BlogHub
          </Link>

          {/* Desktop Menu */}
          <div style={{
            display: 'flex',
            gap: '2rem',
            alignItems: 'center'
          }}>
            <div style={{
              display: 'flex',
              gap: '2rem'
            }}
            className="desktop-menu">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#ff00cc';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'white';
                  }}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Auth Buttons */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              {user ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <span style={{ color: 'rgba(255,255,255,0.8)' }} className="welcome-text">
                    Welcome, {user.name}
                  </span>
                  <button
                    onClick={handleLogout}
                    style={{
                      background: 'linear-gradient(135deg, #ff00cc, #3333ff)',
                      border: 'none',
                      color: 'white',
                      padding: '8px 20px',
                      borderRadius: '25px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 5px 15px rgba(255,0,204,0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <Link to="/login">
                    <button style={{
                      background: 'transparent',
                      border: '1px solid rgba(255,0,204,0.5)',
                      color: 'white',
                      padding: '8px 20px',
                      borderRadius: '25px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255,0,204,0.1)';
                      e.currentTarget.style.borderColor = '#ff00cc';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}>
                      Login
                    </button>
                  </Link>
                  <Link to="/signup">
                    <button className="btn-gradient" style={{ padding: '8px 20px' }}>
                      Sign Up
                    </button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '1.5rem',
                cursor: 'pointer'
              }}
              className="mobile-menu-button"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'rgba(15, 12, 41, 0.98)',
            backdropFilter: 'blur(10px)',
            padding: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  padding: '0.5rem',
                  textAlign: 'center'
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
      
      {/* Add CSS for responsive design */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .mobile-menu-button {
            display: block !important;
          }
          .welcome-text {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;