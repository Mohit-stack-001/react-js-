import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      
      <div className="contact-hero">
        <h1>Contact Us ☕</h1>
        <p>We would love to hear from you. Visit us or send a message!</p>
      </div>

      <div className="contact-content">
        
        {/* Contact Info */}
        <div className="contact-info">
          <div className="info-card">
            <h3>📍 Location</h3>
            <p>123 Coffee Street, Your City</p>
          </div>

          <div className="info-card">
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-card">
            <h3>📧 Email</h3>
            <p>support@coffeehouse.com</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send Message</h2>
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message ☕</button>
          </form>
        </div>
      </div>

      {/* Google Map */}
<div className="map-section">
  <iframe
    title="Google Map"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.637902832794!2d77.4126!3d30.3165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390929c5b5c5b5b5%3A0x1234567890abcdef!2sDehradun%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1690000000000"
    width="100%"
    height="400"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>

    </div>
  );
};

export default Contact;