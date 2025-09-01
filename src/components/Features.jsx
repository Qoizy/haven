import React from "react";
import { MdOutlineVolumeOff, MdChair } from "react-icons/md";
import { FiWifi } from "react-icons/fi";

const Features = () => {
  return (
    <section className="text-white py-16">
      <div className="max-w-5xl mx-auto text-center p-4">
        <h2 className="text-3xl md:text-4xl font-semibold mb-2">
          Your Space, Your Flow
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-12">
          Every detail of Haven is designed to help you work smarter, feel
          calmer, <br className="hidden md:block" /> and get more done without
          distraction.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="w-16 h-16 mx-auto rounded-full bg-[#b37b43] flex items-center justify-center">
              <MdOutlineVolumeOff className="text-white" size={28} />
            </div>
            <h3 className="font-semibold mt-4 text-xl">Quiet by Design</h3>
            <p className="text-gray-400 text-sm mt-2 px-8">
              Enjoy a distraction-free environment built for focus, from
              soundproof rooms to serene open spaces.
            </p>
          </div>

          <div>
            <div className="w-16 h-16 mx-auto rounded-full bg-[#b37b43] flex items-center justify-center">
              <MdChair className="text-white" size={28} />
            </div>
            <h3 className="font-semibold mt-4 text-xl">Premium Comfort</h3>
            <p className="text-gray-400 text-sm mt-2 px-8">
              Ergonomic seating, spacious desks, and calming interiors to keep
              you comfortable all day.
            </p>
          </div>

          <div>
            <div className="w-16 h-16 mx-auto rounded-full bg-[#b37b43] flex items-center justify-center">
              <FiWifi className="text-white" size={28} />
            </div>
            <h3 className="font-semibold mt-4 text-xl">Always Connected</h3>
            <p className="text-gray-400 text-sm mt-2 px-8">
              Enjoy lightning-fast internet, seamless tech support, and a
              workspace built to keep you plugged in.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
