import React from "react";
import "./Homepage.css"
const Homepage = () => {
  return (
    <>
      <h1>Welcome to Our Amazing Website</h1>
      <p>Discover the best features and services tailored just for you.</p>
      <button>Get Started</button>

      <h2>Why Choose Us?</h2>
      <div className="feature-grid">
        <div className="feature">
          <h3>Fast & Reliable</h3>
          <p>Experience lightning-fast performance with our optimized platform.</p>
        </div>
        <div className="feature">
          <h3>Secure</h3>
          <p>Your data is protected with top-tier security measures.</p>
        </div>
        <div className="feature">
          <h3>User-Friendly</h3>
          <p>Intuitive design that makes everything easy to use.</p>
        </div>
      </div>

      <h2>What Our Users Say</h2>
      <div className="testimonial">
        "This website changed my life! Highly recommend." - User A
      </div>
      <div className="testimonial">
        "Incredible features and support. 10/10." - User B
      </div>


      <div className="footer-links">
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
        <a href="#privacy">Privacy</a>
      </div>
      <p>&copy; 2023 Your Company. All rights reserved.</p>
    </>
  );
};

export default Homepage;