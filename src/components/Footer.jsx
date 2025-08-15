import React, { useState } from "react";
import { FaTwitter, FaInstagram, FaFacebookF } from "react-icons/fa";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribing email:", email);
    setEmail("");
  };

  return (
    <footer className="text-white py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <div className="order-1 md:order-none">
            <h3 className="text-sm font-semibold mb-4 leading-relaxed max-w-[200px]">
              Get updates on new features, spaces and events
            </h3>

            <form
              onSubmit={handleSubscribe}
              className="flex items-center space-x-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full bg-gray-800 rounded-2xl px-4 py-2 text-sm text-white placeholder-gray-400 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-[#b79259] to-[#a3743f] hover:opacity-90 text-white px-5 py-2 rounded-full text-sm font-medium transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="order-2 grid grid-cols-2 gap-8 md:contents">
            <div className="order-2 grid-cols-1 sm:grid-cols-2 sm:col-span-1 md:col-span-1">
              <h4 className="text-xl font-semibold mb-4">Explore</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>
                  <a href="#" className="hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Category
                  </a>
                </li>
              </ul>
            </div>

            <div className="order-3">
              <h4 className="text-xl font-semibold mb-4">Contact</h4>
              <div className="space-y-3">
                <p className="text-sm text-gray-300 leading-relaxed">
                  123, Workspace Ave
                  <br />
                  Lagos, Nigeria
                </p>
                <p className="text-sm text-gray-300 mt-2">+234 810 456 20</p>
                <a
                  href="mailto:hello@haven.com"
                  className="text-sm text-gray-300 hover:text-white block mt-2"
                >
                  hello@haven.com
                </a>
              </div>
            </div>

            <div className="order-4 ">
              <h4 className="text-xl font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-300 mb-4">
                <li>
                  <a href="#" className="hover:text-white">
                    Term of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy Policy
                  </a>
                </li>
              </ul>

              <div className="flex items-center space-x-4">
                <a
                  href="#"
                  className="text-gray-300 hover:text-white"
                  aria-label="Twitter"
                >
                  <FaTwitter size={24} />
                </a>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white"
                  aria-label="Instagram"
                >
                  <FaInstagram size={24} />
                </a>
                <a
                  href="#"
                  className="text-gray-300 hover:text-white"
                  aria-label="Facebook"
                >
                  <FaFacebookF size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-transparent flex flex-col md:flex-row justify-between items-center">
        <div className="text-gray-400 text-sm mb-4 md:mb-0">
          2025 Haven. All rights reserved.
        </div>

        <div className="text-5xl font-serif text-gray-700 tracking-custom-wide">
          HAVEN
        </div>
      </div>
    </footer>
  );
};

export default Footer;
