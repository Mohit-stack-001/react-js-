import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <span className="badge">🚀 Productivity Redefined</span>
          <h1>
            Master Your Time <br />
            with <span>FocusFlow</span>
          </h1>
          <p>
            Plan smarter, focus deeper, and get more done every day
            with an all-in-one productivity system.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Get Started Free</button>
            <button className="secondary-btn">View Demo</button>
          </div>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71"
            alt="FocusFlow dashboard"
          />
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>Everything You Need to Stay Focused</h2>
        <p className="section-subtitle">
          Built for creators, freelancers, and high-performing teams.
        </p>

        <div className="features-grid">
          <div className="feature-card">
            <img src="https://undraw.co/api/illustrations/undraw_to_do_list_re_9nt7.svg" alt="" />
            <h3>Smart Task Management</h3>
            <p>Prioritize, schedule, and complete tasks without stress.</p>
          </div>

          <div className="feature-card">
            <img src="https://undraw.co/api/illustrations/undraw_focus_re_7iue.svg" alt="" />
            <h3>Distraction Blocking</h3>
            <p>Stay in deep focus mode by blocking time-wasting sites.</p>
          </div>

          <div className="feature-card">
            <img src="https://undraw.co/api/illustrations/undraw_analytics_re_dkf8.svg" alt="" />
            <h3>Productivity Analytics</h3>
            <p>Track habits, focus time, and performance insights.</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <h2>Loved by Productive People</h2>

        <div className="testimonial-grid">
          <div className="testimonial-card">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="" />
            <p>
              “FocusFlow completely transformed how I work every day.”
            </p>
            <span>Jane Doe · Freelancer</span>
          </div>

          <div className="testimonial-card">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="" />
            <p>
              “Clean UI, powerful features, and insanely easy to use.”
            </p>
            <span>John Smith · Entrepreneur</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      
    </div>
  );
};

export default Home;
