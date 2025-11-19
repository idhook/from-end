// src/components/Footer.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { BsFacebook } from "react-icons/bs";
import { RiTwitterXFill } from "react-icons/ri";
import { BsInstagram } from "react-icons/bs";

const Footer = () => {
  const location = useLocation();
  const isHome = location.pathname === "/"; // Hanya Home yang boleh punya footer

  // Kalau bukan halaman home → langsung return null (footer ga muncul sama sekali)
  if (!isHome) {
    return null;
  }

  return (
    <footer className="bg-black text-white rounded-t-3xl mt-16">
      <div className="flex flex-col md:flex-row justify-between p-8 md:px-32 px-5 gap-10">

        {/* Food Khas Bontang */}
        <div className="w-full md:w-1/4">
          <h1 className="font-semibold text-2xl pb-4 bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500 text-transparent bg-clip-text">
            Food Khas Bontang
          </h1>
          <p className="text-sm text-gray-300 leading-relaxed max-w-xs">
            Biarkan lidah Anda menari dalam simfoni cita rasa Kalimantan Timur — 
            laut yang murah hati, rempah yang membara, dan warisan Bontang yang hidup di setiap suapan.
          </p>
        </div>

        {/* Daftar */}
        <div>
          <h1 className="font-semibold text-xl pb-4 bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500 text-transparent bg-clip-text">
            Daftar
          </h1>
          <nav className="flex flex-col gap-3 text-gray-300">
            <Link to="/menu" className="hover:text-orange-400 transition">
              Menu
            </Link>
            <Link to="/about" className="hover:text-orange-400 transition">
              Tentang
            </Link>
            <Link to="/review" className="hover:text-orange-400 transition">
              Rating
            </Link>
          </nav>
        </div>

        {/* Hubungi */}
        <div>
          <h1 className="font-semibold text-xl pb-4 bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500 text-transparent bg-clip-text">
            Hubungi
          </h1>
          <nav className="flex flex-col gap-3 text-gray-300">
            <p>Email: idhoooweb@gmail.com</p>
            <p>Contact: +62 2888kapan kapan</p>
            <p>IG: @idhookk_</p>
            <div className="flex gap-5 mt-4">
              <BsFacebook className="text-2xl hover:text-orange-400 cursor-pointer transition" />
              <RiTwitterXFill className="text-2xl hover:text-orange-400 cursor-pointer transition" />
              <BsInstagram className="text-2xl hover:text-orange-400 cursor-pointer transition" />
            </div>
          </nav>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 py-5 text-center text-sm text-gray-400">
        © 2025 web by idhooo erpeel — 
        <span className="text-orange-400 font-medium"> Program By RPL</span> | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;