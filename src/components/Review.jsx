import React from "react";
import ReviewCard from "../layouts/ReviewCard";
import img1 from "../assets/img/pic1.jpg";
import img2 from "../assets/img/pic2.jpg";
import img3 from "../assets/img/pic3.jpg";

const Review = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center md:px-32 px-5 bg-gradient-to-b from-yellow-50 to-white">
      <h1 className="text-4xl font-semibold text-center lg:pt-16 pt-24 pb-10 text-yellow-600">
        Rating pembeli
      </h1>

      <div className="flex flex-col md:flex-row gap-8 mt-5">
        <ReviewCard
          img={img1}
          name="Ridho Ehe"
          rating={5}
          review="Makanannya luar biasa enak! Pelayanan cepat, dan suasana restoran sangat nyaman. Pasti bakal balik lagi!"
        />
        <ReviewCard
          img={img2}
          name="Asa Woilahj"
          rating={4}
          review="Rasanya mantap dan porsinya banyak. Staff-nya juga ramah banget, cocok buat makan bareng keluarga!"
        />
        <ReviewCard
          img={img3}
          name="Atha eak"
          rating={5}
          review="Tempat yang wajib dikunjungi! Semua menunya lezat dan tampilannya menggugah selera."
        />
      </div>
    </div>
  );
};

export default Review;
