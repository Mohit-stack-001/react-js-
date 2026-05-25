import React from 'react'
import { Link } from 'react-router-dom'

import "./Navbar.css"
const Navbar = () => {
  return (
    <nav className='nav'>
        <h1 className='h' >FocusFlow</h1>
        <ul className='ul'>
               <Link to="/">Home</Link>
               <Link to="/about">About</Link>
               <Link to="/service">Service</Link>
                 <Link to="/contact">Contact</Link>
        </ul>
        <button className='btn'>Register</button>
    </nav>
  )
}


export default Navbar