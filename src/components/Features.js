import React from "react";

function Features() {
  return (
    <section className="features">
      <h2>Why Choose CareerConnect?</h2>
      <div className="feature-grid">
        <div className="feature-box">
          <i className="fas fa-user-graduate"></i>
          <h3>Student Friendly</h3>
          <p>Built to help students discover the right internships with ease.</p>
        </div>
        <div className="feature-box">
          <i className="fas fa-building"></i>
          <h3>Company Collaboration</h3>
          <p>Connect directly with verified recruiters and companies.</p>
        </div>
        <div className="feature-box">
          <i className="fas fa-chart-line"></i>
          <h3>Growth Opportunities</h3>
          <p>Gain experience and upskill through real-world projects.</p>
        </div>
      </div>
    </section>
  );
}

export default Features;
