import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-med">Med</span><span className="logo-tech">Tech</span>
          </div>
          <p className="footer-text">
            Your personal health companion powered by AI
          </p>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/upload">Upload</Link>
            <Link to="/chat">Chat</Link>
            <Link to="/doctors">Doctors</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
