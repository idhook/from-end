import React, { useState } from "react";
import { BsStarFill, BsStarHalf } from "react-icons/bs";

const MenuCard = ({ img, title, price, onAdd }) => {
  const [quantity, setQuantity] = useState(0);

  const handleAdd = () => {
    setQuantity(quantity + 1);
    onAdd(title, price);
  };

  const handleMinus = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="w-full lg:w-1/4 p-5 shadow-[rgba(0,_0,_0,_0.24)_0px_3px_8px] rounded-lg">
      <img className="rounded-xl" src={img} alt={title} />
      <div className="space-y-4">
        <h3 className="font-semibold text-center text-xl pt-6">{title}</h3>
        
        {/* rating */}
        <div className="flex justify-center">
          <BsStarFill className="text-brightColor" />
          <BsStarFill className="text-brightColor" />
          <BsStarFill className="text-brightColor" />
          <BsStarFill className="text-brightColor" />
          <BsStarHalf className="text-brightColor" />
        </div>

        <div className="flex flex-col items-center gap-3">
          <h3 className="font-semibold text-lg">Rp {price}</h3>

          {/* tombol + - */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleMinus}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
            >
              −
            </button>
            <span className="text-lg font-semibold">{quantity}</span>
            <button
              onClick={handleAdd}
              className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
