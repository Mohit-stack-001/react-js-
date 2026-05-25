import React from "react"
import "./Footer.css"
const Footer=()=>{
    return(
               <footer className="footer">
  <div className="footer-container">

    <div className="footer-col">
      <h2 className="footer-logo">Brew<span>Bean</span></h2>
      <p>
        Serving freshly brewed happiness with every cup.
        Premium beans. Rich aroma. Perfect taste.
      </p>
    </div>

    <div className="footer-col">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Menu</a></li>
        <li><a href="#">Gallery</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>

    <div className="footer-col">
      <h3>Contact Us</h3>
      <p>📍 Dehradun, India</p>
      <p>📞 +91 98765 43210</p>
      <p>✉ info@brewbean.com</p>
    </div>

    <div className="footer-col">
      <h3>Follow Us</h3>
      <div className="socials">
        <a href="#">🌐</a>
        <a href="#">📘</a>
        <a href="#">📸</a>
        <a href="#">🐦</a>
      </div>
    </div>

  </div>

  <div className="footer-bottom">
    © 2026 BrewBean Coffee | All Rights Reserved
  </div>
</footer>
    )
}
export default Footer;