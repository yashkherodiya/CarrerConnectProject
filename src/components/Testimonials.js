import React from "react";

function Testimonials() {
  return (
    <section className="testimonials">
      <h2>What Our Community Says</h2>
      <div className="testimonial-cards">
        <div className="testimonial animate-fadeInUp">
          <div className="rating">
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
          </div>
          <p>"CareerConnect helped me land my first internship in just 2 weeks! The platform made it so easy to connect with great companies."</p>
          <h4>- Priya Sharma</h4>
          <span>Software Intern at TechCorp</span>
        </div>
        <div className="testimonial animate-fadeInUp" style={{animationDelay: '0.1s'}}>
          <div className="rating">
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
            <i className="fas fa-star"></i>
          </div>
          <p>"As a recruiter, I found the perfect candidates effortlessly. The quality of students on CareerConnect is outstanding!"</p>
          <h4>- Rajesh Mehta</h4>
          <span>HR Manager at InnovateLabs</span>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;