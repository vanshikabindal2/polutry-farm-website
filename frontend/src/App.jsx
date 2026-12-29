import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Footer from "./components/Footer/Footer";
import Contact from "./Pages/ContactUS/Contact";
import Product from "./Pages/Products/Product";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import WhatsAppWidget from "./components/WhatsAppWidget/WhatsAppWidget";

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop/>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Product />} />
      </Routes>
      <Footer />
       <WhatsAppWidget/>
    </BrowserRouter>
  );
}

export default App;