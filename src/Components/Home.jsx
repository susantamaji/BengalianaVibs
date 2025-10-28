import React, { useState } from "react";
import { Play, Search } from "lucide-react";
import pizzaImg from "../assets/Home/pizza.svg"; // replace with your main image
import food1 from "../assets/Home/slid1.svg";   // side dishes
import food2 from "../assets/Home/slid2.svg";
import food3 from "../assets/Home/slid3.svg";


import { FaStar } from "react-icons/fa";
const offers = [
  { id: 1, name: "Kebab", price: "10$", rating: 4.5, image: "https://www.licious.in/blog/wp-content/uploads/2020/12/Chicken-Kebab.jpg" },
  { id: 2, name: "Chicken Tikka", price: "15$", rating: 4.8, image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f" },
  { id: 3, name: "Desi Chowmein", price: "8$", rating: 4.2, image: "https://www.chilitochoc.com/wp-content/uploads/2021/03/Desi-Chow-Mein-featured-720x720.jpg" },
  { id: 4, name: "Chicken Chargha", price: "28$", rating: 5.0, image: "https://i.ytimg.com/vi/nYBztlmoXHU/maxresdefault.jpg" },
  { id: 5, name: "Paneer Butter Masala", price: "12$", rating: 4.6, image: "https://tse4.mm.bing.net/th/id/OIP.LeLJGoB8jmm_Weoa-ujqXgHaJ4?w=720&h=960&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 6, name: "Fish Curry", price: "18$", rating: 4.9, image: "https://tse4.mm.bing.net/th/id/OIP.rc_4F2f_IEJzRamLfz2lKAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 7, name: "Veg Biryani", price: "9$", rating: 4.3, image: "https://tse2.mm.bing.net/th/id/OIP.LadujoU81UAUhQjy9gElUwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 8, name: "Mutton Curry", price: "22$", rating: 4.7, image: "https://tse1.mm.bing.net/th/id/OIP.tAgpJ8RFzKe0MoptZ0zYkAHaFj?w=1024&h=768&rs=1&pid=ImgDetMain&o=7&rm=3" },
];


const testimonials = [
  {
    name: "Ravi Kumar",
    text: "The food was absolutely amazing! The kebabs were tender and flavorful.",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Priya Sharma",
    text: "Loved the Chicken Tikka! Quick delivery and great packaging.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Amit Verma",
    text: "Best Desi Chowmein I’ve had in years! Highly recommend.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
];

import { FaUtensils, FaRupeeSign } from "react-icons/fa";
import Footer from "./Footer";

const menuData = {
  "Combo Thali": [
    {
      name: "Veg Special Combo Thali",
      price: "₹180",
      image: "https://i.pinimg.com/originals/e1/da/d5/e1dad5315972c8a9db86fb01d69c7ecb.jpg",
      desc: "Veg Fried Rice + Paneer Butter Masala + Salad + Papad + Sweets",
    },
    {
      name: "Chicken Special Combo Thali",
      price: "₹250",
      image: "https://img.freepik.com/premium-photo/special-chicken-thali-from-indian-cuisine-food-platter-consists-chicken-curry-lentils-jeera-rice-roti-onions-selective-focus_726363-1252.jpg?w=2000",
      desc: "Chicken Curry + Jeera Rice + Salad + Papad + Sweets",
    },
    {
      name: "Chicken Special Combo Thali",
      price: "₹250",
      image: "https://img.freepik.com/premium-photo/special-chicken-thali-from-indian-cuisine-food-platter-consists-chicken-curry-lentils-jeera-rice-roti-onions-selective-focus_726363-1252.jpg?w=2000",
      desc: "Chicken Curry + Jeera Rice + Salad + Papad + Sweets",
    },
     {
      name: "Veg Special Combo Thali",
      price: "₹180",
      image: "https://i.pinimg.com/originals/e1/da/d5/e1dad5315972c8a9db86fb01d69c7ecb.jpg",
      desc: "Veg Fried Rice + Paneer Butter Masala + Salad + Papad + Sweets",
    },
  ],
  Lunch: [
    {
      name: "Paneer Butter Masala",
      price: "₹200",
      image: "https://www.vegrecipesofindia.com/wp-content/uploads/2020/01/paneer-butter-masala-1.jpg",
      desc: "Rich, creamy and full of flavor, served with naan or rice.",
    },
    {
      name: "Dal Tadka with Steamed Rice",
      price: "₹150",
      image: "https://img.freepik.com/premium-photo/dal-tadka-complemented-by-steamed-rice_1179130-168669.jpg",
      desc: "Traditional Indian comfort food with a touch of ghee and spice.",
    },
    {
      name: "Dal Tadka with Steamed Rice",
      price: "₹150",
      image: "https://img.freepik.com/premium-photo/dal-tadka-complemented-by-steamed-rice_1179130-168669.jpg",
      desc: "Traditional Indian comfort food with a touch of ghee and spice.",
    },
  ],
  "Special Menu": [
    {
      name: "Tandoori Chicken",
      price: "₹300",
      image: "https://recipehub.com.au/wp-content/uploads/2024/07/Tandoori-Chicken-Recipe.jpg",
      desc: "Smoky and juicy chicken marinated in spicy yogurt blend.",
    },
    {
      name: "Mutton Biryani",
      price: "₹350",
      image: "https://www.cubesnjuliennes.com/wp-content/uploads/2021/03/Best-Mutton-Biryani-Recipe.jpg",
      desc: "Slow-cooked rice layered with tender mutton and aromatic spices.",
    },
  ],
  Breakfast: [
    {
      name: "Masala Dosa",
      price: "₹120",
      image: "https://vismaifood.com/storage/app/uploads/public/8b4/19e/427/thumb__1200_0_0_0_auto.jpg",
      desc: "Crispy South Indian dosa with potato masala filling.",
    },
    {
      name: "Aloo Paratha",
      price: "₹100",
      image: "https://sinfullyspicy.com/wp-content/uploads/2010/09/18-500x500.jpg",
      desc: "Fluffy paratha stuffed with spicy mashed potatoes and butter.",
    },
  ],
}
const Home = () => {
  const [activeTab, setActiveTab] = useState("Combo Thali");
  const itemsPerPage = 4;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(offers.length / itemsPerPage);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = offers.slice(indexOfFirstItem, indexOfLastItem);

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  return (
    <>
      <section className="bg-gradient-to-r from-[#FFF8E7] to-[#FFEFD0] py-16 md:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center px-6 md:px-10 lg:px-16 gap-10">

          {/* Left Content */}
          <div className="flex-1 text-center md:text-left space-y-5 animate-fadeInUp">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white shadow-md px-3 py-1 rounded-full text-sm text-gray-700">
              <span className="w-3 h-3 rounded-full bg-red-500"></span>
              People Trust us
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
              We’re <span className="text-red-500">Serious</span> For{" "}
              <br />
              <span className="text-yellow-500">Food & Delivery</span>.
            </h1>

            {/* Subtitle */}
            <p className="text-gray-600 text-lg md:text-xl max-w-lg mx-auto md:mx-0">
              Best cooks and best delivery guys all at your service. Hot tasty
              food will reach you in 60 minutes.
            </p>

            {/* Search Bar */}
            <div className="relative w-full md:w-[80%] mx-auto md:mx-0 mt-4">
              {/* <input
                type="text"
                placeholder="Search food"
                className="w-full px-5 py-3 rounded-full shadow-md border border-gray-200 focus:outline-none text-gray-700 placeholder-gray-400"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-yellow-400 hover:bg-yellow-500 text-white p-2 rounded-full transition">
                <Search size={20} />
              </button> */}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mt-6 justify-center md:justify-start">
              <button className="bg-red-500 text-white px-6 py-3 rounded-full hover:bg-red-600 transition font-medium">
                Download App
              </button>

              {/* <button className="flex items-center gap-2 px-5 py-3 rounded-full border border-gray-300 hover:bg-gray-100 transition text-gray-700">
                <Play size={20} className="text-red-500" />
                Watch Video
              </button> */}
            </div>
          </div>

          {/* Right Image Section */}
          <div className="flex-1 relative flex justify-center items-center">
            {/* Main Image */}
            <div className="relative animate-float">
              <img
                src={pizzaImg}
                alt="Pizza Girl"
                className="w-[280px] sm:w-[350px] md:w-[420px] lg:w-[460px] rounded-full"
              />
            </div>

            {/* Floating Foods */}
            <img
              src={food1}
              alt="food1"
              className="absolute top-8 left-0 w-16 sm:w-20 md:w-24 animate-bounce-slow"
            />
            <img
              src={food2}
              alt="food2"
              className="absolute bottom-10 left-10 w-16 sm:w-20 md:w-24 animate-bounce-delay"
            />
            <img
              src={food3}
              alt="food3"
              className="absolute bottom-6 right-0 w-16 sm:w-20 md:w-24 animate-bounce-slow"
            />
          </div>
        </div>
      </section>

      {/* spacial offer------------ */}
      <section className="bg-white py-16 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Today <span className="text-red-500">Special</span> Offers
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-10">
          Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting
          Industry. Lorem Ipsum Has Been The Industry's Standard Dummy Text Ever
          Since The 1500s.
        </p>

        {/* Cards */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-6">
          {currentItems.map((offer) => (
            <div
              key={offer.id}
              className="relative bg-white shadow-lg rounded-2xl p-5 transition-transform transform hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative overflow-hidden rounded-full w-40 h-40 mx-auto">
                <img
                  src={offer.image}
                  alt={offer.name}
                  className="w-full h-full object-cover rounded-full transition-transform duration-500 hover:scale-110"
                />
                <span className="absolute bottom-2 right-6 bg-yellow-400 text-white font-bold px-3 py-1 rounded-full text-sm">
                  {offer.price}
                </span>
              </div>
              <div className="mt-4">
                <div className="flex justify-center items-center space-x-1 mb-2">
                  <FaStar className="text-yellow-400" />
                  <span className="text-gray-600">({offer.rating})</span>
                </div>
                <h3 className="text-lg font-semibold text-red-500 mb-1">
                  {offer.name}
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  Lorem Ipsum Is Simply Dummy Text Of The Printing Industry.
                </p>
                <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full transition-colors">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4 mt-10">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className={`px-4 py-2 rounded-full text-white ${currentPage === 1
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-red-500 hover:bg-red-600"
              }`}
          >
            Prev
          </button>

          {/* Page Indicators */}
          <div className="flex space-x-2">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`w-8 h-8 rounded-full ${currentPage === index + 1
                  ? "bg-red-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className={`px-4 py-2 rounded-full text-white ${currentPage === totalPages
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-red-500 hover:bg-red-600"
              }`}
          >
            Next
          </button>
        </div>
      </section>


      <section className="bg-gradient-to-r from-red-50 to-yellow-50 py-16">
        <h2 className="text-3xl font-bold text-center mb-8">
          What Our <span className="text-red-500">Customers Say</span>
        </h2>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white shadow-md p-6 rounded-2xl hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center space-x-4 mb-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <h4 className="font-semibold text-gray-800">{t.name}</h4>
              </div>
              <p className="text-gray-600 text-sm italic">“{t.text}”</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-10">
            Our <span className="text-red-500">Menu</span>
          </h2>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.keys(menuData).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full border transition-all duration-300 ${activeTab === tab
                    ? "bg-red-500 text-white shadow-md"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-red-100"
                  }`}
              >
                <FaUtensils />
                <span className="font-medium">{tab}</span>
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-10 px-6">
            {menuData[activeTab].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center bg-white rounded-xl shadow hover:shadow-xl transition-all p-4 hover:-translate-y-1"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-full object-cover mr-5 border-4 border-red-100 transition-transform duration-300 hover:scale-105"
                />

                {/* Details */}
                <div className="flex-1 text-left">
                  <h3 className="text-lg font-semibold text-red-500">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">{item.desc}</p>
                  <div className="flex items-center text-gray-800 font-bold">
                    <FaRupeeSign className="mr-1 text-yellow-500" /> {item.price}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer/>
    </>
  );
};

export default Home;
