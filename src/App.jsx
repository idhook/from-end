import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Menu from "./components/Menu";
import Footer from "./components/Footer";
import Review from "./components/Review";
import Cart from "./components/Cart"; // 🆕 Tambah baris ini

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="pt-20"> {/* biar ga ketiban navbar kalau fixed */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/review" element={<Review />} />
          <Route path="/cart" element={<Cart />} /> {/* 🆕 Tambahkan ini */}
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
