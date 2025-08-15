import React, { useState } from "react";
import logo from "../assets/logo.png";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = ["Home", "Category", "Pricing", "About", "Contact"];

  return (
    <nav className="text-white px-6 py-4 mb-8 flex items-center justify-between relative z-50">
      <div className="flex items-center gap-2">
        <img src={logo} alt="HAVEN" className="w-10 h-10" />
        <span className="text-lg tracking-wider font-semibold">HAVEN</span>
      </div>

      <ul className="text-xl md:text-lg hidden lg:flex items-center gap-6 bg-[#111111] rounded-full px-6 py-2 text-sm tracking-wide">
        {navLinks.map((item) => (
          <li
            key={item}
            className="cursor-pointer hove:text-[#C3924B] transition-colors duration-300"
          >
            {item}
          </li>
        ))}
      </ul>

      <div className="hidden lg:flex items-center gap-4">
        <button className="text-xl md:text-lg px-5 py-2 text-sm tracking-wide hover:text-[#C3924B] transition-colors duration-300">
          Login
        </button>
        <button className="text-xl md:text-lg px-5 py-2 bg-[#111111] rounded-full text-sm tracking-wide hover:text-[#C3924B] transition-colors duration-300">
          Explore our space
        </button>
      </div>

      <div className="lg:hidden">
        <button onClick={toggleMenu} aria-label="Toggle Menu">
          {isOpen ? (
            <HiX className="text-2xl text-white" />
          ) : (
            <HiMenu className="text-2xl text-white" />
          )}
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-[#0A0A0A] border-t border-gray-800 flex flex-col items-center gap-6 p-6 lg:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <li
                key={item}
                className="px-6 py-2 bg-[#111111] rounded-full text-sm tracking-wide hover:text-[#C3924B] transition-colors duration-300"
              >
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-4 mt-4">
            <button className="px-6 py-2 text-sm tracking-wide hover:text-[#C3924B] transition-colors duration-300">
              Login
            </button>
            <button className="px-6 py-2 bg-[#111111] rounded-full text-sm tracking-wide hover:text-[#C3924B] transition-colors duration-300">
              Explore our space
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
