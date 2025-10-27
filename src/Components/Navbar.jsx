import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import { Bounce, ToastContainer, toast } from 'react-toastify';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Reusable underline animation for active route
  const underlineClass = (isActive) =>
    `relative px-1 duration-300 ${isActive ? "text-yellow-600 font-semibold" : "text-orange-900"
    } after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-orange-400 after:left-0 after:-bottom-1 after:transition-all after:duration-300 hover:after:w-full hover:text-yellow-600`;

  const handelclick = () => {
    toast.warn('Comming Soon...', {
      position: "top-center",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
  }
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-[#FFF8E7] to-[#FFEFD0] shadow-md backdrop-blur-md">
      <ToastContainer />
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <NavLink to={"/"}><img src={logo} alt="logo" className="w-36 sm:w-32 md:w-50" /></NavLink>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-10 font-medium text-lg">
          <NavLink to="/" className={({ isActive }) => underlineClass(isActive)}>
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => underlineClass(isActive)}
          >
            About Us
          </NavLink>
          <NavLink
            to="/service"
            className={({ isActive }) => underlineClass(isActive)}
          >
            Services
          </NavLink>
          <NavLink
            to="/menu"
            className={({ isActive }) => underlineClass(isActive)}
          >
            Menu
          </NavLink>
          <NavLink
            to="/gallery"
            className={({ isActive }) => underlineClass(isActive)}
          >
            Food Gallery
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) => underlineClass(isActive)}
          >
            Contact Us
          </NavLink>
        </ul>

        {/* Download App Button */}
        <div className="hidden md:block">
          <button onClick={handelclick} className="bg-yellow-500 text-gray-800 font-bold px-6 py-2 rounded-full hover:bg-red-600 transition text-sm lg:text-base">
            Download App
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-orange-600 focus:outline-none"
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-[#FFF8E7] absolute top-16 left-0 w-full shadow-lg transition-transform duration-500 ease-in-out ${menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <ul className="flex flex-col space-y-6 p-6 text-lg font-semibold text-orange-700">
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => underlineClass(isActive)}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => underlineClass(isActive)}
          >
            About Us
          </NavLink>
          <NavLink
            to="/service"
            className={({ isActive }) => underlineClass(isActive)}
          >
            Services
          </NavLink>
          <NavLink
            to="/menu"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => underlineClass(isActive)}
          >
            Menu
          </NavLink>
          <NavLink
            to="/gallery"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => underlineClass(isActive)}
          >
            Food Gallery
          </NavLink>
         
          <NavLink
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => underlineClass(isActive)}
          >
            Contact Us
          </NavLink>

          {/* Mobile Download Button */}
          <button className="bg-red-500 text-white py-2 rounded-full hover:bg-red-600 transition w-full">
            Download App
          </button>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
