import React from 'react';
import { Link } from 'react-router-dom';

const Features = () => {
  return (
    <section className="features">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Powerful Features</h2>
          <p className="section-subtitle">
            Everything you need for comprehensive healthcare management
          </p>
        </div>
        
        <div className="features-grid">
          <div className="feature-card" data-aos="fade-up" data-aos-delay="100">
            <div className="feature-icon upload-icon">
              <i className="fas fa-upload"></i>
            </div>
            <h3 className="feature-title">Upload Reports</h3>
            <p className="feature-description">
              Upload your medical reports and get instant AI-powered analysis
            </p>
            <Link to="/upload" className="feature-link">
              Learn More <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
          
          <div className="feature-card" data-aos="fade-up" data-aos-delay="200">
            <div className="feature-icon chat-icon">
              <i className="fas fa-comments"></i>
            </div>
            <h3 className="feature-title">GARUN.ai Chat</h3>
            <p className="feature-description">
              Chat with our AI assistant for personalized health insights
            </p>
            <Link to="/chat" className="feature-link">
              Learn More <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
          
          <div className="feature-card" data-aos="fade-up" data-aos-delay="300">
            <div className="feature-icon doctors-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <h3 className="feature-title">Find Doctors</h3>
            <p className="feature-description">
              Discover healthcare providers near you with geolocation
            </p>
            <Link to="/doctors" className="feature-link">
              Learn More <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

          <div className="feature-card" data-aos="fade-up" data-aos-delay="400">
            <div className="feature-icon prescription-icon">
              <i className="fas fa-prescription-bottle-alt"></i>
            </div>
            <h3 className="feature-title">Medication Tracker</h3>
            <p className="feature-description">
              Track medications, dosages, and get reminder notifications
            </p>
            <Link to="/medications" className="feature-link">
              Learn More <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

          <div className="feature-card" data-aos="fade-up" data-aos-delay="500">
            <div className="feature-icon appointment-icon">
              <i className="fas fa-calendar-check"></i>
            </div>
            <h3 className="feature-title">Appointment Booking</h3>
            <p className="feature-description">
              Book appointments with doctors and manage your schedule
            </p>
            <Link to="/appointments" className="feature-link">
              Learn More <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

          <div className="feature-card" data-aos="fade-up" data-aos-delay="600">
            <div className="feature-icon emergency-icon">
              <i className="fas fa-ambulance"></i>
            </div>
            <h3 className="feature-title">Emergency Services</h3>
            <p className="feature-description">
              Quick access to emergency contacts and urgent care locations
            </p>
            <Link to="/emergency" className="feature-link">
              Learn More <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

          <div className="feature-card" data-aos="fade-up" data-aos-delay="700">
            <div className="feature-icon health-icon">
              <i className="fas fa-heartbeat"></i>
            </div>
            <h3 className="feature-title">Health Monitoring</h3>
            <p className="feature-description">
              Track vital signs, symptoms, and health metrics over time
            </p>
            <Link to="/monitoring" className="feature-link">
              Learn More <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

          <div className="feature-card" data-aos="fade-up" data-aos-delay="800">
            <div className="feature-icon insurance-icon">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h3 className="feature-title">Insurance Integration</h3>
            <p className="feature-description">
              Connect with insurance providers for seamless billing
            </p>
            <Link to="/insurance" className="feature-link">
              Learn More <i className="fas fa-arrow-right"></i>
            </Link>
          </div>

          <div className="feature-card" data-aos="fade-up" data-aos-delay="900">
            <div className="feature-icon family-icon">
              <i className="fas fa-users"></i>
            </div>
            <h3 className="feature-title">Family Health</h3>
            <p className="feature-description">
              Manage health records for your entire family in one place
            </p>
            <Link to="/family" className="feature-link">
              Learn More <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
