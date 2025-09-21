import React from 'react';
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Transform Your Healthcare?</h2>
          <p className="cta-description">
            Join thousands of users who trust MedTech for their health management needs.
          </p>
          <div className="cta-buttons">
            <Link to="/upload" className="btn btn-primary btn-large">
              <i className="fas fa-bolt"></i>
              Start Your Journey
            </Link>
            <Link to="/chat" className="btn btn-secondary btn-large">
              <i className="fas fa-comments"></i>
              Chat with AI
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
