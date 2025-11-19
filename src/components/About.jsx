import React, { useState, useEffect } from "react";
import axios from "axios";
import img from "../assets/img/about.png";
import Button from "../layouts/Button";

const About = () => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row justify-center items-center lg:px-32 px-5">
      <img src={img} alt="img" />

      <div className="space-y-4 lg:pt-14">
        <h1 className="font-semibold text-4xl text-center md:text-start">
          Tentang Kami
        </h1>
        <p>
        “Selamat datang di tempat di mana setiap hidangan diciptakan dengan perhatian penuh dan cita rasa terbaik. Kami percaya bahwa makanan bukan hanya soal rasa, 
        tetapi juga tentang pengalaman—tentang aroma yang menggugah selera, suasana yang membuat nyaman, dan momen yang ingin selalu diingat.
        Dengan bahan-bahan pilihan dan resep yang diracik dengan hati,
        kami menghadirkan sajian yang bukan sekadar mengenyangkan, tetapi menghangatkan. Di sini, setiap kunjungan adalah cerita, dan setiap rasa adalah kenangan.”
        </p>

        {showInfo && (
          <p className="text-lg font-semibold text-brightColor">
            Info lebih lanjut hubungi: <br />
            <span className="underline">idhoooerpeel@gmail.com</span>
          </p>
        )}

        <div className="flex justify-center lg:justify-start">
          <Button 
            title={showInfo ? "Tutup Info" : "Tampilkan Lebih Banyak"} 
            onClick={() => setShowInfo(!showInfo)} 
          />
        </div>
      </div>
    </div>
  );
};

export default About;
