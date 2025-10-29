import React from "react";

function Stats() {
  return (
    <section className="stats">
      <div className="stat animate-fadeInUp">
        <h2>1200+</h2>
        <p>Active Internships</p>
      </div>
      <div className="stat animate-fadeInUp" style={{animationDelay: '0.1s'}}>
        <h2>300+</h2>
        <p>Recruiting Companies</p>
      </div>
      <div className="stat animate-fadeInUp" style={{animationDelay: '0.2s'}}>
        <h2>5000+</h2>
        <p>Students Placed</p>
      </div>
    </section>
  );
}

export default Stats;