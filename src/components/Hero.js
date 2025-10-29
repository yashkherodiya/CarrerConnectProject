import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Launch Your Career</h1>
        <p>Find the perfect internships and job opportunities to kickstart your professional journey</p>
        <div className="hero-buttons">
          <button className="btn-primary btn-compact">
            <i className="fas fa-search"></i>
            Find Internships
          </button>
          <button className="btn-outline btn-compact">
            <i className="fas fa-briefcase"></i>
            Browse Jobs
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;