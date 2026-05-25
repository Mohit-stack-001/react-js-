import { useState } from 'react'

import {BrowserRouter, Routes, Route} from "react-router-dom"

import './App.css'
import Hero from './Hero'
import Nav from './Nav'
import Footer from './Footer'
import About from './pages/About'
import Menu from './pages/Menu'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Cart from "./pages/Cart";
import Payment from './pages/Payment'
import Success from './pages/Success'
import Order from "./pages/Order";


function App() {
 

  return (
        <BrowserRouter>
      <Nav/>
        <Routes>
           <Route path="/menu" element={<Menu />} />
          <Route path="/" element={<Hero/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/menu" element={<Menu/>}/>
          <Route path="/gallery" element={<Gallery/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/success" element={<Success />} />
          <Route path="/order" element={<Order />} />
        </Routes>
        <Footer />
    </BrowserRouter>
  )
}

export default App
