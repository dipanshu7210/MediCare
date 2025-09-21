import React from 'react';

const Stats = () => {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-item" data-aos="fade-up" data-aos-delay="100">
            <div className="stat-number">10K+</div>
            <div className="stat-label">Reports Analyzed</div>
          </div>
          <div className="stat-item" data-aos="fade-up" data-aos-delay="200">
            <div className="stat-number">5K+</div>
            <div className="stat-label">Happy Users</div>
          </div>
          <div className="stat-item" data-aos="fade-up" data-aos-delay="300">
            <div className="stat-number">99.9%</div>
            <div className="stat-label">Accuracy Rate</div>
          </div>
          <div className="stat-item" data-aos="fade-up" data-aos-delay="400">
            <div className="stat-number">24/7</div>
            <div className="stat-label">AI Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
