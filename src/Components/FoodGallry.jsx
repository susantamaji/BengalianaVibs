import { NavLink } from 'react-router-dom'
import banner from "../assets/Home/banner.png"
import Footer from './Footer'
import React, { useState } from "react";

const foodData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    date: "15 January, 2025",
    author: "Chef Rohan",
    category: "Food & Cuisine",
    title: "The Art of Seasonal Cooking: Why We Change Our Menu Every Quarter",
    shortDesc:
      "Discover how seasonal ingredients inspire our ever-evolving menu and create unique dining experiences throughout the year.",
    fullDesc:
      "Every season brings new produce and flavors that inspire our chefs to reinvent dishes. From spring’s fresh greens to winter’s hearty spices, our goal is to reflect nature’s rhythm on every plate. We believe food tastes best when it’s aligned with the seasons.",
  },
  {
    id: 2,
    image: "https://i.pinimg.com/originals/e1/da/d5/e1dad5315972c8a9db86fb01d69c7ecb.jpg",
    date: "10 March, 2025",
    author: "Chef Priya",
    category: "Dinner Specials",
    title: "5 Must-Try Dishes From Our New Dinner Menu",
    shortDesc:
      "Explore our most popular dinner items, crafted to satisfy every craving.",
    fullDesc:
      "Our dinner menu features a mix of traditional and modern flavors — from creamy butter chicken to fusion sushi platters. Each dish is made using locally sourced ingredients for maximum freshness and flavor.",
  },
  {
    id: 3,
    image: "https://www.yahire.com/blogs/wp-content/uploads/2017/04/summer-cocktails.jpg",
    date: "22 April, 2025",
    author: "Chef Aman",
    category: "Drinks & Cocktails",
    title: "Signature Cocktails You’ll Love at Our Pub Nights",
    shortDesc:
      "Get ready to sip on our handcrafted cocktails that are sure to impress.",
    fullDesc:
      "From tangy mojitos to smoky old fashioneds, our mixologists craft each drink with precision and creativity. Join us every Friday for live music and cocktail specials!",
  },
  // ➕ Add more cards here if needed
];

function FoodGallry() {
  const [selectedCard, setSelectedCard] = useState(null);

  const handleToggle = (id) => {
    setSelectedCard(selectedCard === id ? null : id);
  };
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
          <h1 className="text-4xl md:text-5xl mt-[100px] font-bold mb-4 hover:text-cyan-500 transition duration-300">OUR SERVICES</h1>
          {/* Breadcrumb */}
          <p className="mt-4 text-2xl font-bold">
            <a href="#" className="text-yellow-500 hover:underline"> <NavLink to={"/"}>Home</NavLink></a> /
            <span className="text-gray-300"><NavLink to={"/service"}>Our Services</NavLink></span>
          </p>
        </div>
      </section>

      <div className="bg-gradient-to-t from-gray-200 to-yellow-100 text-white py-16 px-6 md:px-12 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-700">
          Our <span className="text-yellow-700">Food Stories</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {foodData.map((item) => (
            <div
              key={item.id}
              className="bg-[#16221e] rounded-xl overflow-hidden shadow-lg hover:scale-105 hover:shadow-yellow-500/30 transition-transform duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <div className="text-sm text-gray-400 mb-2">
                  {item.date} | By: {item.author} |{" "}
                  <span className="text-yellow-500">{item.category}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-300 mb-4">
                  {selectedCard === item.id ? item.fullDesc : item.shortDesc}
                </p>
                <button
                  onClick={() => handleToggle(item.id)}
                  className="text-yellow-500 border border-yellow-500 px-4 py-2 rounded-md hover:bg-yellow-500 hover:text-black transition-all"
                >
                  {selectedCard === item.id ? "Show Less" : "Read More"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>



      <Footer />
    </div>
  )
}

export default FoodGallry