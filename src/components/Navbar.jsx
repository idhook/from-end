import React, { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../layouts/Button";
import { AiOutlineMenuUnfold, AiOutlineClose, AiOutlineShoppingCart } from "react-icons/ai";
import logo from "../assets/img/indonesian-resto.png";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  // contoh jumlah pesanan (nanti bisa diganti dari context / props)
  const [cartCount, setCartCount] = useState(3);

  const handleChange = () => {
    setMenu(!menu);
  };

  const closeMenu = () => {
    setMenu(false);
  };

  return (
    <div className="fixed w-full">
      <div>
        <div className="flex flex-row justify-between p-5 md:px-32 px-5 bg-white shadow-[0_3px_10px_rgb(0,0,0,0.2)]">
          
          {/* LOGO */}
          <div className="flex flex-row items-center cursor-pointer space-x-3">
            <img src={logo} alt="Indonesian Resto Logo" className="w-10 h-10 rounded-full" />
            <h1 className="text-xl font-semibold">Indo Resto</h1>
          </div>

          {/* NAVBAR DESKTOP */}
          <nav className="hidden md:flex flex-row items-center text-lg font-medium gap-8">
            <Link to="/" className="hover:text-brightColor transition-all">
              Home
            </Link>
            <Link to="/menu" className="hover:text-brightColor transition-all">
              Menu
            </Link>
            <Link to="/about" className="hover:text-brightColor transition-all">
              About
            </Link>

            {/* KERANJANG PESANAN */}
            <Link to="/cart" className="relative hover:text-brightColor transition-all">
              <AiOutlineShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
                  {cartCount}
                </span>
              )}
            </Link>

            <Button title="Login" />
          </nav>

          {/* MENU MOBILE */}
          <div className="md:hidden flex items-center">
            {menu ? (
              <AiOutlineClose size={25} onClick={handleChange} />
            ) : (
              <AiOutlineMenuUnfold size={25} onClick={handleChange} />
            )}
          </div>
        </div>

        {/* MOBILE NAV */}
        <div
          className={`${
            menu ? "translate-x-0" : "-translate-x-full"
          } lg:hidden flex flex-col absolute bg-black text-white left-0 top-20 font-semibold text-2xl text-center pt-8 pb-4 gap-8 w-full h-fit transition-transform duration-300`}
        >
          <Link to="/" onClick={closeMenu} className="hover:text-brightColor">
            Home
          </Link>
          <Link to="/menu" onClick={closeMenu} className="hover:text-brightColor">
            Menu
          </Link>
          <Link to="/about" onClick={closeMenu} className="hover:text-brightColor">
            About
          </Link>

          {/* KERANJANG PESANAN MOBILE */}
          <Link
            to="/cart"
            onClick={closeMenu}
            className="relative flex justify-center hover:text-brightColor"
          >
            <AiOutlineShoppingCart size={28} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-10 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
                {cartCount}
              </span>
            )}
          </Link>

          <Button title="Login" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
