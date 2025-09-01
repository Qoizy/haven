import React from "react";
import CTAImage from "../assets/CTA-image.png";

const CTA = () => {
  return (
    <section className="relative text-white py-18">
      <div
        className="rounded-2xl bg-cover bg-center bg-no-repeat w-full h-[300px] flex flex-col items-center justify-center text-white text-center"
        style={{
          backgroundImage: `url(${CTAImage})`,
        }}
      >
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-2 leading-tight">
            Ready to work smarter?
          </h2>

          <p className="text-sm md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join Haven today and step into a workspace designed for focus,
            comfort and results.
          </p>

          <button className="bg-[#b79259] hover:bg-[#cda869] text-black font-bold text-lg px-12 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Experience a Free Day
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
