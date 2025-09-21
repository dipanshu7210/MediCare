import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <Link to="/">
              <span className="logo-med">Med</span><span className="logo-tech">Tech</span>
            </Link>
          </div>
          
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`} id="nav-menu">
            <ul className="nav-list">
              <li className="nav-item">
                <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/chat" className={`nav-link ${location.pathname === '/chat' ? 'active' : ''}`}>
                  Chat
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/geolocation" className={`nav-link ${location.pathname === '/geolocation' ? 'active' : ''}`}>
                  Hospitals Near You
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="nav-actions">
            <button className="settings-btn">
              <i className="fas fa-cog"></i>
            </button>
            <Link to="/login" className="login-link">Login</Link>
            <Link to="/login" className="signup-btn">Sign up</Link>
            <div className="profile-container">
              <div className="profile-icon">
                <i className="fas fa-user"></i>
                <span className="notification-dot"></span>
              </div>
            </div>
            <div className="hamburger" id="hamburger" onClick={toggleMenu}>
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
