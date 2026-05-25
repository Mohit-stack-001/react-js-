import React, { useState } from 'react';
import "./Contact.css"
const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here (e.g., send to API or log)
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    // Reset form
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  return (
    <div>
      {/* Header */}
      <header className="bg-dark py-3 mb-4">
        <h1 className="text-center text-white">Contact Us</h1>
      </header>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="contact-card">
                <h2 className="text-center mb-4">Get in Touch</h2>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your name"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Enter your phone number"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Your Message</label>
                    <textarea
                      className="form-control"
                      rows="5"
                      placeholder="Write your message..."
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="text-center">
                    <button type="submit" className="btn btn-custom">Send Message</button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Contact Info Section */}
          <div className="row text-center mt-5">
            <div className="col-md-4">
              <h5>📍 Address</h5>
              <p>123 Travel Street, Adventure City, India</p>
            </div>

            <div className="col-md-4">
              <h5>📞 Phone</h5>
              <p>+91 98765 43210</p>
            </div>

            <div className="col-md-4">
              <h5>📧 Email</h5>
              <p>info@tourismwebsite.com</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;