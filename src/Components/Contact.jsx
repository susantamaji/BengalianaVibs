import React from 'react'
import banner from "../assets/Home/banner.png"
import { NavLink } from 'react-router-dom'
import Footer from './Footer'

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";



function Contact() {
  return (
    <div>
      <section className="relative bg-gray-900 text-white h-[470px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img src={banner} alt="Ship Export" className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        {/* Content */}
        <div className="relative  md:text-center px-20 py-20 text-center ">
          <h1 className="text-4xl md:text-5xl mt-[100px] font-bold mb-4 hover:text-cyan-500 transition duration-300">Contact Us</h1>
          {/* Breadcrumb */}
          <p className="mt-4 text-2xl font-bold">
            <a href="#" className="text-yellow-500 hover:underline"> <NavLink to={"/"}>Home</NavLink></a> /
            <span className="text-gray-300"><NavLink to={"/service"}>Our Services</NavLink></span>
          </p>
        </div>
      </section>


      <section className="bg-gradient-to-t from-gray-200 to-yellow-100 text-gray-700 py-16 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Section */}
          <div>

            <h2 className="text-4xl font-bold mb-4 italic">Get In Touch</h2>
            <p className="text-gray-700 mb-8 leading-relaxed italic">
              Have a craving for something delicious? Reach out to us for
              reservations, catering, or any inquiries. We’re happy to serve you
              the best taste in town!
            </p>

            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center space-x-3 hover:text-yellow-500 transition">
                <FaMapMarkerAlt className="text-yellow-500" />
                <span>BengalianaVibes Restaurant, Park Street, Kolkata, India</span>
              </li>
              <li className="flex items-center space-x-3 hover:text-yellow-500 transition">
                <FaPhoneAlt className="text-yellow-500" />
                <span>+91 3243241232</span>
              </li>
              <li className="flex items-center space-x-3 hover:text-yellow-500 transition">
                <FaEnvelope className="text-yellow-500" />
                <span>abc@gamil.com</span>
              </li>
            </ul>

            <p className="mt-6 text-gray-600">Open 10:00 am – 10:00 pm (All Days)</p>

            {/* Social Icons */}
            <div className="flex space-x-4 mt-6">
              {[FaFacebookF, FaInstagram, FaYoutube].map((Icon, index) => (
                <div
                  key={index}
                  className="w-10 h-10 flex items-center justify-center bg-yellow-500 rounded-full cursor-pointer hover:bg-yellow-500 transition-all duration-300"
                >
                  <Icon />
                </div>
              ))}
            </div>
          </div>

          {/* Right Section - Contact Form */}
          <div className="bg-[#eeefca] p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-semibold mb-6">Your Details</h3>
            <form className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Name *"
                  className="w-full p-3 rounded-md bg-transparent border border-gray-600 focus:border-yellow-500 outline-none"
                />
                <input
                  type="email"
                  placeholder="Email Address *"
                  className="w-full p-3 rounded-md bg-transparent border border-gray-600 focus:border-yellow-500 outline-none"
                />
              </div>
              <input
                type="text"
                placeholder="Subject *"
                className="w-full p-3 rounded-md bg-transparent border border-gray-600 focus:border-yellow-500 outline-none"
              />
              <textarea
                rows="5"
                placeholder="Comments / Questions"
                className="w-full p-3 rounded-md bg-transparent border border-gray-600 focus:border-yellow-500 outline-none resize-none"
              ></textarea>

              <button
                type="submit"
                className="bg-yellow-500 text-black px-8 py-3 rounded-md font-semibold hover:bg-yellow-600 transition-all duration-300"
              >
                Contact Us
              </button>
            </form>
          </div>
        </div>
      </section>





      <Footer />
    </div>
  )
}

export default Contact