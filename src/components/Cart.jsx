import React, { useState } from "react";
import { useLocation } from "react-router-dom";

const Cart = () => {
  const location = useLocation();
  const cart = location.state?.cart || [];

  const [name, setName] = useState("");
  const [isConfirming, setIsConfirming] = useState(false);

  const formatRupiah = (num) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleOrder = () => {
    setIsConfirming(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Masukkan nama terlebih dahulu!");
      return;
    }
    alert(`Pesanan atas nama ${name} berhasil dikonfirmasi!`);
    setIsConfirming(false);
    setName("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center lg:px-32 px-5">
      <h1 className="text-4xl font-semibold text-center mb-8">
        Keranjang Pesanan
      </h1>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-lg">Belum ada pesanan</p>
      ) : (
        <div className="w-full max-w-lg bg-white rounded-lg shadow-md p-5">
          {cart.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b py-2"
            >
              <span>
                {item.title} x {item.quantity}
              </span>
              <span>{formatRupiah(item.price * item.quantity)}</span>
            </div>
          ))}

          <div className="flex justify-between font-bold text-lg pt-3">
            <span>Total</span>
            <span>{formatRupiah(total)}</span>
          </div>

          {/* Tombol Buat Pesanan */}
          {!isConfirming ? (
            <button
              onClick={handleOrder}
              className="mt-6 w-full bg-brightColor hover:bg-orange-600 text-white font-semibold py-3 rounded-full"
            >
              Buat Pesanan
            </button>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <input
                type="text"
                placeholder="Masukkan nama Anda"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brightColor"
              />
              <button
                type="submit"
                className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-full"
              >
                Konfirmasi Pesanan
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default Cart;
