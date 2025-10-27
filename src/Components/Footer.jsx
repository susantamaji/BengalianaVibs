import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import logo from "../assets/logo.png"

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-gray-200 to-yellow-100 text-gray-700 py-12 border-t border-gray-100">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6">
        {/* Brand */}
        <div>
          <h2 className="text-xl font-semibold text-red-500 mb-4">
            <img src={logo} alt="" />
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="text-yellow-500 hover:text-red-500 transition-colors duration-300"
            >
              <FaFacebookF size={18} />
            </a>
            <a
              href="#"
              className="text-yellow-500 hover:text-red-500 transition-colors duration-300"
            >
              <FaInstagram size={18} />
            </a>
            <a
              href="#"
              className="text-yellow-500 hover:text-red-500 transition-colors duration-300"
            >
              <FaTwitter size={18} />
            </a>
          </div>
        </div>

        {/* About Us */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-500 mb-4">About Us</h3>
          <ul className="space-y-2 text-sm">
            {["About Us", "Service Us", "Contact", "Company"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-red-500 transition-colors duration-300"
                >
                  {item}
                </a>
              </li> 
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-500 mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            {["Partnership", "Terms of Use", "Privacy", "Sitemap"].map(
              (item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="hover:text-red-500 transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Subscribe */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-500 mb-4">
            Get in touch
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Email"
              className="flex-1 px-4 py-2 rounded-l-full bg-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-300 transition"
            />
            <button className="px-5 py-2 bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-medium rounded-r-full transition-all duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-sm text-gray-400 mt-10">
        Copyright © {new Date().getFullYear()} <span className="text-yellow-700 font-semibold">BengalianaVibes</span>.
        <p className="pt-2">DESIGNED & DEVELOPED BY: LK TECHNOLOGY</p>
      </div>
    </footer>
  );
};

export default Footer;
