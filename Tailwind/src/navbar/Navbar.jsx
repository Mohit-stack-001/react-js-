import React from "react";
import {Link}from "react-router-dom"
function Navbar() {
  return (
    <header className="flex justify-between items-center px-8 lg:px-16 py-6 text-white absolute w-full z-20">
      <h1 className="text-3xl font-bold tracking-widest">EXPLORE</h1>

      <nav className="hidden md:flex space-x-8 text-lg">
        <Link to="/" className="hover:text-yellow-400 transition">
          Home
        </Link>
        <Link to="/destinations" className="hover:text-yellow-400 transition">
          Destinations
        </Link>
        <Link to="/adventures" className="hover:text-yellow-400 transition">
          Adventures
        </Link>
        <Link to="/tours" className="hover:text-yellow-400 transition">
          Tours
        </Link>
        <Link to="/contact" className="hover:text-yellow-400 transition">
          Contact
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;