import React from "react";
import office1 from "../assets/office-1.png";
import office2 from "../assets/office-2.png";
import office3 from "../assets/office-3.png";
import arrow from "../assets/arrow.png";

const HeroSection = () => {
  return (
    <section className="text-white md:py-4">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
        <div className="relative px-6 sm:px-8 md:px-12 lg:px-12">
          <div className="space-y-2 md:space-y-3">
            <p className="text-4xl md:text-5xl font-bold">Productivity has a</p>
            <p className="text-4xl md:text-5xl font-bold">New Sound</p>
            <p className="text-4xl md:text-5xl font-bold">
              <span className="relative inline-block">Silence</span>
            </p>
          </div>

          <div className="">
            <img
              src={arrow}
              alt="arrow"
              className="absolute left-[180px] sm:left-[200px] md:left-[240px] top-[50px] md:top-[60px] w-[140px] md:w-[160px] h-auto pointer-events-none select-none"
            />
          </div>

          <p className="text-gray-400 mt-10 leading-relaxed max-w-lg md:max-w-md">
            Work in a beautifully designed space that supports flexibility,
            collaboration and deep focus. Enjoy fast internet, premium amenities
            and everything you need to do your best work.
          </p>

          <button className="mt-8 md:mt-10 bg-[#cda869] text-black font-semibold px-6 py-3 rounded-full hover:bg-[#b79259] transition">
            Experience a Free Day
          </button>
        </div>

        <div className="hidden lg:flex w-full gap-1 items-end">
          {/* <div className="hidden lg:contents"> */}
          <div className="w-[40%] overflow-hidden rounded-tr-[30px]">
            <img
              src={office1}
              alt="workspace"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[30%] overflow-hidden ">
            <h1 className="text-center text-gray-400 font-bold mb-4 text-3xl tracking-custom-wide px-1 ">
              HAVEN
            </h1>
            <img
              src={office2}
              alt="workspace"
              className="w-full h-[390px] object-cover flex-1 rounded-tl-[30px] rounded-br-[30px]"
            />
          </div>
          <div className="w-[40%] overflow-hidden rounded-tl-[30px] rounded-br-[30px]">
            <img
              src={office3}
              alt="workspace"
              className="w-full h-full object-cover"
            />
          </div>
          {/* </div> */}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
