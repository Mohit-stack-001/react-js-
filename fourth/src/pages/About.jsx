import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="about-overlay">
          <h1>About <span>BrewBean</span></h1>
          <p>Passion for coffee. Dedication to quality.</p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-text">
            <h2>Our Story</h2>
            <p>
              BrewBean was founded with one mission — to serve the finest
              handcrafted coffee made from premium beans sourced from
              around the world. Every cup we serve reflects our love,
              passion, and commitment to excellence.
            </p>
            <p>
              From roasting to brewing, we ensure perfection in every step.
              Our café is more than coffee — it's an experience.
            </p>
          </div>

          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80"
              alt="Coffee"
            />
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-us">
        <h2>Why Choose Us</h2>
        <div className="why-grid">
          <div className="why-card">
            <h3>☕ Premium Beans</h3>
            <p>Carefully selected and ethically sourced coffee beans.</p>
          </div>
          <div className="why-card">
            <h3>🔥 Expert Roasting</h3>
            <p>Perfect roasting technique for bold flavor & aroma.</p>
          </div>
          <div className="why-card">
            <h3>💛 Cozy Atmosphere</h3>
            <p>A warm and welcoming place to relax and enjoy.</p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat-box">
          <h2>10+</h2>
          <p>Years Experience</p>
        </div>
        <div className="stat-box">
          <h2>50K+</h2>
          <p>Happy Customers</p>
        </div>
        <div className="stat-box">
          <h2>25+</h2>
          <p>Special Blends</p>
        </div>
      </section>

      {/* TEAM */}
      <section className="team">
        <h2>Meet Our Baristas</h2>
        <div className="team-grid">
          <div className="team-card">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="" />
            <h4>Arjun Sharma</h4>
            <p>Head Barista</p>
          </div>
          <div className="team-card">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="" />
            <h4>Priya Mehta</h4>
            <p>Coffee Specialist</p>
          </div>
          <div className="team-card">
            <img src="https://randomuser.me/api/portraits/men/65.jpg" alt="" />
            <h4>Rahul Verma</h4>
            <p>Roasting Expert</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;