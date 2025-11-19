import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MenuCard from "../layouts/MenuCard";

// contoh gambar (ganti sesuai punyamu)
import img1 from "../assets/img/img1.jpg";
import img2 from "../assets/img/img2.jpg";
import img3 from "../assets/img/img3.jpg";
import img4 from "../assets/img/img4.jpg";
import img5 from "../assets/img/img5.jpg";
import img6 from "../assets/img/img6.jpg";

const Menu = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  // fungsi untuk menambah item ke keranjang
  const addToCart = (title, price) => {
    const itemIndex = cart.findIndex((item) => item.title === title);
    if (itemIndex >= 0) {
      const newCart = [...cart];
      newCart[itemIndex].quantity += 1;
      setCart(newCart);
    } else {
      setCart([...cart, { title, price, quantity: 1 }]);
    }
  };

  // fungsi untuk pindah ke halaman keranjang
  const handleConfirm = () => {
    navigate("/cart", { state: { cart } });
  };

  return (
    <div className="min-h-screen flex flex-col items-center lg:px-32 px-5">
      {/* Judul */}
      <h1 className="text-4xl font-semibold text-center pt-24 pb-10">
        Menu
      </h1>

      {/* Daftar Menu */}
      <div className="flex flex-wrap gap-8 justify-center">
        <MenuCard img={img1} title="Ayam Bakar" price={10000} onAdd={addToCart} />
        <MenuCard img={img2} title="Steak" price={12000} onAdd={addToCart} />
        <MenuCard img={img3} title="Kentang" price={23000} onAdd={addToCart} />
        <MenuCard img={img4} title="Sate Taichan" price={15000} onAdd={addToCart} />
        <MenuCard img={img5} title="Chicken Fried Rice" price={25000} onAdd={addToCart} />
        <MenuCard img={img6} title="Chicken Tiska" price={17000} onAdd={addToCart} />
      </div>

      {/* Tombol Konfirmasi Pesanan */}
      {cart.length > 0 && (
        <div className="mt-10">
          <button
            onClick={handleConfirm}
            className="bg-brightColor hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-full transition-all shadow-md"
          >
            Konfirmasi Pesanan ({cart.length})
          </button>
        </div>
      )}
    </div>
  );
};

export default Menu;
