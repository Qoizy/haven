import React from "react";
import mainspace from "../assets/main-space.png";
import grouproom from "../assets/group-room.png";
import privatebooth from "../assets/private-booth.png";
import reflection from "../assets/reflection-room.png";

const SpaceSection = () => {
  return (
    <section className="text-white px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          See Haven
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-10">
          Step into a workspace designed to help you breathe, think and create.
          Every corner of Haven is intentional from the lighting to the layout.
          A glimpse into where focus meets comfort.
        </p>

        <div className="grid md:grid-cols-3 gap-4 auto-rows-[250px]">
          <div className="relative overflow-hidden rounded-2xl md:row-span-2">
            <img
              src={mainspace}
              alt="Main Space"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#b37b43]/80 to-transparent flex items-end p-3">
              <span className="text-sm font-semibold">Main Space</span>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={grouproom}
              alt="Small Group Room"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#b37b43]/80 to-transparent flex items-end p-3">
              <span className="text-sm font-semibold">Small group Room</span>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={privatebooth}
              alt="Private Booth"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full h-16bg-gradient-to-t from-[#b37b43]/80 to-transparent flex items-end p-3">
              <span className="text-sm font-semibold">Private Booth</span>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl md:col-span-2">
            <img
              src={reflection}
              alt="Reflection Room"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#b37b43]/80 to-transparent flex items-end p-3">
              <span className="text-sm font-semibold">Reflection Room</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpaceSection;
