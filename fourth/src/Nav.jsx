
import {Link}from "react-router-dom"
import "./Nav.css"
import React, { useEffect, useState } from "react";
const Nav=()=>{
  const [cartCount, setCartCount] = useState(0);

useEffect(() => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  setCartCount(cart.length);
}, []);
    return (
           
<nav className="navbar">
 <div className="logo">
  <div className="logo-icon">
    <svg viewBox="0 0 64 64" width="34" height="34">
      <ellipse cx="32" cy="32" rx="18" ry="26" fill="#6f4e37"/>
      <path d="M32 6 C28 20, 36 28, 32 58" stroke="#d7a86e" strokeWidth="3" fill="none"/>
    </svg>
  </div>
  <h1>
    Uncle<span>Bean</span>
  </h1>
</div>
  <ul className="nav-links">
      <Link to="/">Home</Link>
   <Link to="/about">About</Link>
   <Link to="/menu">Menu</Link>
   <Link to="/gallery">Gallery</Link>
  <Link to="/contact">Contact</Link>
  <Link to="/orders">Orders</Link>

  </ul>
  <div className="right-section">
  <Link to="/cart">
    <button className="cart-btn">🛒 Cart ({cartCount})</button>
  </Link>

  <Link to="/order">
    <button className="nav-btn">Order Now</button>
  </Link>
</div>

  

  {/* Mobile Menu Icon */}
  <div className="menu-toggle">
    ☰
  </div>
</nav>
    )
}
export default Nav