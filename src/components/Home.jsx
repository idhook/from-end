// src/components/Home.jsx
import React from "react";
import Button from "../layouts/Button";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Foto + Efek Parallax */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-110 transition-transform duration-1000 hover:scale-100"
          style={{ backgroundImage: "url('./assets/img/hero.jpg')" }}
        />
        {/* Gradient overlay + hiasan glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/50 via-transparent to-teal-900/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* HIASAN 1: Lingkaran glow di belakang teks */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-96 md:w-[600px] md:h-[600px] bg-amber-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute w-64 h-64 md:w-96 md:h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse-slow animation-delay-2000" />
      </div>

      {/* HIASAN 2: Partikel kecil di sudut */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-amber-400/30 rounded-full blur-2xl animate-float" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-teal-400/30 rounded-full blur-2xl animate-float animation-delay-3000" />

      {/* Konten Utama */}
      <div className="relative z-20 text-center px-6 max-w-7xl mx-auto">
        {/* Tagline + garis emas */}
        <div className="mb-10">
          <p className="text-amber-300 font-bold tracking-widest text-sm md:text-lg animate-fade-in">
            ★ RESTORAN KHAS BONTANG SEJAK 2010 ★
          </p>
          <div className="w-48 h-1 bg-gradient-to-r from-amber-500 via-yellow-400 to-teal-500 mx-auto mt-4 rounded-full shadow-glow" />
        </div>

        {/* Judul Utama — Super Mewah */}
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold leading-none">
          <span className="block bg-gradient-to-r from-amber-300 via-yellow-300 to-teal-300 bg-clip-text text-transparent animate-gradient-shift drop-shadow-2xl">
            RASA ASLI
          </span>
          <span className="block text-white mt-3 tracking-tight drop-shadow-2xl">
            B O N T A N G
          </span>
        </h1>

        <p className="mt-8 text-xl md:text-2xl text-gray-100 font-light max-w-3xl mx-auto leading-relaxed animate-fade-in delay-500">
          Laut Selat Makassar bertemu rempah Borneo — 
          setiap suapan adalah perjalanan rasa yang tak terlupakan.
        </p>

        {/* Tombol Ganda + Glow */}
        <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in delay-700">
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full blur-xl opacity-70 group-hover:opacity-100 transition duration-500" />
            <Button
              title="Pesan Sekarang"
              onClick={() => navigate("/menu")}
              className="relative px-16 py-6 text-xl font-bold bg-white text-black rounded-full shadow-2xl hover:shadow-amber-500/70 transform hover:scale-110 transition-all duration-300"
            />
          </div>
          <button
            
            onClick={() => navigate("/about")}
            className="px-14 py-6 text-xl font-medium border-2 border-white/60 text-white rounded-full backdrop-blur-md hover:bg-white/10 transition-all duration-300"
          >
            Cerita Kami
          </button>
        </div>

        {/* Mini Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 text-center text-white animate-fade-in delay-900">
          {["50+", "15+", "100%"].map((num, i) => (
            <div key={i}>
              <h3 className="text-5xl font-black text-amber-400">{num}</h3>
              <p className="text-sm text-gray-300 mt-2">
                {i === 0 ? "Menu Legendaris" : i === 1 ? "Tahun Melayani" : "Bahan Lokal"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;