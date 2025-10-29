// pages/About.js
import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-hero">
        <h1>About CareerConnect</h1>
        <p>Bridging the gap between talent and opportunity</p>
      </div>
      
      <div className="about-content">
        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            At CareerConnect, we're dedicated to helping students and professionals 
            find the perfect career opportunities while enabling companies to discover 
            exceptional talent.
          </p>
        </section>

        <section className="about-section">
          <h2>What We Do</h2>
          <div className="features-grid">
            <div className="feature-card">
              <i className="fas fa-graduation-cap"></i>
              <h3>Internship Placement</h3>
              <p>Connect students with meaningful internship experiences</p>
            </div>
            <div className="feature-card">
              <i className="fas fa-briefcase"></i>
              <h3>Job Placement</h3>
              <p>Help professionals find their dream careers</p>
            </div>
            <div className="feature-card">
              <i className="fas fa-building"></i>
              <h3>Company Solutions</h3>
              <p>Provide companies with top-tier talent acquisition</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;