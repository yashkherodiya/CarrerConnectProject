import React from "react";

function HowItWorks() {
  return (
    <section className="how-it-works">
      <h2>How It Works</h2>
      <div className="steps">
        <div className="step">
          <span className="step-number">1</span>
          <h3>Create an Account</h3>
          <p>Sign up as a student or company to get started.</p>
        </div>
        <div className="step">
          <span className="step-number">2</span>
          <h3>Find Opportunities</h3>
          <p>Explore internships and placements that match your goals.</p>
        </div>
        <div className="step">
          <span className="step-number">3</span>
          <h3>Apply & Connect</h3>
          <p>Apply directly and communicate with recruiters easily.</p>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
