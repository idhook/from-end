import React from "react";

const ReviewCard = ({ img, name, review, rating }) => {
  return (
    <div className="w-full md:w-1/3 bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-xl transition duration-300">
      {/* Teks review */}
      <div className="relative">
        <span className="text-6xl text-yellow-400 absolute -top-5 left-0 opacity-20">“</span>
        <p className="text-gray-600 italic text-justify mt-4 px-2">
          {review}
        </p>
        <span className="text-6xl text-yellow-400 absolute -bottom-10 right-2 opacity-20">”</span>
      </div>

      {/* Foto + Nama + Rating */}
      <div className="flex flex-col items-center mt-6">
        <img
          className="rounded-full w-20 h-20 object-cover border-4 border-yellow-400 shadow-md"
          src={img}
          alt="reviewer"
        />
        <h3 className="font-semibold text-lg mt-3 text-gray-800">{name}</h3>

        {/* Rating Bintang */}
        <div className="flex gap-1 mt-2 text-yellow-400 text-lg">
          {Array(5)
            .fill(0)
            .map((_, i) => (
              <span key={i}>{i < rating ? "★" : "☆"}</span>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
