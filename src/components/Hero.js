import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fas fa-sparkles"></i>
            <span>AI-Powered Healthcare</span>
          </div>
          
          <h1 className="hero-title">
            Your Personal<br />
            <span className="gradient-text">Health Companion</span>
          </h1>
          
          <p className="hero-description">
            Transform your healthcare experience with AI-powered report analysis, 
            intelligent chat assistance, and personalized doctor recommendations. 
            Get instant health insights, track your medical history, and connect 
            with qualified healthcare providers near you.
          </p>
          
          <div className="hero-highlights">
            <div className="highlight-item">
              <i className="fas fa-shield-alt"></i>
              <span>HIPAA Compliant</span>
            </div>
            <div className="highlight-item">
              <i className="fas fa-clock"></i>
              <span>24/7 AI Support</span>
            </div>
            <div className="highlight-item">
              <i className="fas fa-mobile-alt"></i>
              <span>Mobile Optimized</span>
            </div>
          </div>
          
          <div className="hero-buttons">
            <Link to="/upload" className="btn btn-primary">
              <i className="fas fa-upload"></i>
              Get Started
              <i className="fas fa-arrow-right"></i>
            </Link>
            <Link to="/chat" className="btn btn-secondary">
              <i className="fas fa-comments"></i>
              Try GARUN.ai
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
