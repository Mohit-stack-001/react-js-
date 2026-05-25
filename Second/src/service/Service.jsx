import React from "react";
import "./Service.css";

const AboutPage = () => {
  return (
    <div className="container">

      <section className="hero">
        <h1>About Us</h1>
        <p>Learn more about our story, mission, and the team behind our success.</p>
      </section>

      <section className="story">
        <h2>Our Story</h2>
        <p>
          Founded in 2020, we started with a simple idea...
        </p>
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80"
          alt="Team working together"
          loading="lazy"
        />
      </section>

      <section className="mission">
        <h2>Our Mission & Values</h2>
        <div className="mission-grid">
          <div className="mission-item">
            <h3>Innovation</h3>
            <p>We constantly push boundaries...</p>
          </div>
          <div className="mission-item">
            <h3>Integrity</h3>
            <p>Honesty and transparency...</p>
          </div>
          <div className="mission-item">
            <h3>Sustainability</h3>
            <p>We're committed to eco-friendly practices...</p>
          </div>
        </div>
      </section>

      <section className="team">
        <h2>Meet the Team</h2>
        <div className="team-grid">
          <div className="team-member">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
              alt="John Doe"
              loading="lazy"
            />
            <h3>John Doe</h3>
            <p>CEO & Founder</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Join Us?</h2>
        <p>Contact us today to learn how we can work together.</p>
        <button>Get in Touch</button>
      </section>

    </div>
  );
};

export default AboutPage;
