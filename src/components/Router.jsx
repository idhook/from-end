import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import Menu from "./components/Menu";
import About from "./components/About";
import Review from "./components/Review";
import Footer from "./components/Footer";
import Cart from "./components/Cart";          // TAMBAHKAN BARIS INI SAJA

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/about" element={<About />} />
      <Route path="/review" element={<Review />} />
      <Route path="/footer" element={<Footer />} />
      <Route path="/cart" element={<Cart />} />   // TAMBAHKAN BARIS INI SAJA
    </Routes>
  );
};

export default Router;