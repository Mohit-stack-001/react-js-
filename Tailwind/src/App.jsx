import React from "react";

import { BrowserRouter,Routes,Route} from "react-router-dom";



import TourismWebsite from "./navbar/Hero";
import DestinationPage from "./navbar/destination";
import TourPage from "./navbar/Tour";
import AdventurePage from "./navbar/Adventure";
import ContactPage from "./Contact";
import Navbar from "./navbar/Navbar";
import Footer from "./navbar/Footer";
const App = () => {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>

     <Route path="/" element={<TourismWebsite />} />
        <Route path="/destinations" element={<DestinationPage />} />
        <Route path="/tours" element={<TourPage />} />
        <Route path="/adventures" element={<AdventurePage />} />
        <Route path="/contact" element={<ContactPage />} />
     </Routes>
     <Footer/>
    </BrowserRouter>
 
  )
}

export default App;