import React from "react";
import "./Footer.css"
const Footer = () => {
  return (
    <section className="footer">
      <div className="footer-container">

        
        <div className="footer-brand">
          <h3>FocusFlow</h3>
          <p>
            Stay focused, organized, and productive with a smarter way
            to manage your time.
          </p>
        </div>

        
        <div className="footer-column">
          <h4>Product</h4>
          <ul>
            <li><a href="#">Features</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Integrations</a></li>
            <li><a href="#">Roadmap</a></li>
          </ul>
        </div>

        
        <div className="footer-column">
          <h4>Company</h4>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        
        <div className="footer-column">
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Cookie Policy</a></li>
          </ul>
        </div>

      </div>

      
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FocusFlow. All rights reserved.</p>

        <div className="footer-socials">
          <a href="#">🌐</a>
          <a href="#">🐦</a>
          <a href="#">💼</a>
          <a href="#">📸</a>
        </div>
      </div>
    </section>
  );
};

export default Footer
