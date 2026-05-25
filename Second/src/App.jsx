import React from "react";

import {BrowserRouter, Routes, Route} from "react-router-dom"

import Navbar from "./navigation/Navbar.jsx"
import Home from "./home.jsx";
import Footer from "./assets/footer/Footer.jsx";
import Homepage from "./homepage/Homepage.jsx";
import AboutPage from "./about/About.jsx";
import ServicesPage from "./service/Service.jsx";
import ContactPage from "./contact/Contact.jsx";
const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={<AboutPage/>} />
          <Route path="/service" element={<ServicesPage/>}/>
          <Route path="/contact" element={<ContactPage/>}/>
        </Routes>
        <Footer />
    </BrowserRouter>
  )
}

export default App;