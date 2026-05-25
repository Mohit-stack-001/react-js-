import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./assets/component/Navbar";
import Footer from "./assets/component/Footer";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Booking from "./pages/Booking";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;