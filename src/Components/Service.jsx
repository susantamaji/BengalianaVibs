import React, { useState } from "react";
import {
  FaUtensils,
  FaTruck,
  FaGlassCheers,
  FaConciergeBell,
  FaBuilding,
  FaBirthdayCake,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
import banner from "../assets/Home/banner.png"
import Footer from "./Footer";


const Service = () => {
  const [selectedService, setSelectedService] = useState();

  const services = [
    {
      id: 1,
      title: "Lunch & Dinner",
      icon: <FaUtensils />,
      desc: "Delicious multi-cuisine lunch and dinner options made from fresh, locally sourced ingredients.",
      items: [
        {
          name: "Paneer Butter Masala",
          image:
            "https://www.cubesnjuliennes.com/wp-content/uploads/2019/11/Paneer-Butter-Masala-Recipe-1.jpg",
        },
        {
          name: "Grilled Chicken Steak",
          image:
            "https://i.pinimg.com/originals/b7/14/40/b7144001ad19192b167115e7519dbf61.jpg",
        },
        {
          name: "Fried Rice Combo",
          image:
            "https://pholamourcafe.com/wp-content/uploads/2022/02/maxresdefault.jpg",
        },
        {
          name: "Veg Thali",
          image:
            "https://tse1.mm.bing.net/th/id/OIP.g02yqZoNjU4tJlR_xK8m_wAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
        },
      ],
    },
    {
      id: 2,
      title: "Home Delivery",
      icon: <FaTruck />,
      desc: "Hot meals delivered right to your doorstep with safety and hygiene guaranteed.",
      items: [
        {
          name: "Biryani Pack",
          image:
            "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80",
        },
        {
          name: "Burger Combo",
          image:
            "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
        },
        {
          name: "Pasta Bowl",
          image:
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80",
        },
        {
          name: "Family Meal Box",
          image:
            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
        },
      ],
    },
    {
      id: 3,
      title: "Wedding Catering",
      icon: <FaBirthdayCake />,
      desc: "Customized wedding menus with full-service catering to make your big day unforgettable.",
      items: [
        {
          name: "Royal Thali",
          image:
            "https://www.holidayhometimes.com/wp-content/uploads/2012/09/HHT-rajasthan.jpg",
        },
        {
          name: "Sweet Corner",
          image:
            "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=600&q=80",
        },
        {
          name: "Mocktail Station",
          image:
            "https://www.crimsonmobilebars.co.uk/images/mocktail3.jpg",
        },
        {
          name: "Buffet Spread",
          image:
            "https://img.freepik.com/premium-photo/photo-gourmet-food-catering-table-white-yummy-dish-catering_763111-47744.jpg",
        },
      ],
    },
    {
      id: 4,
      title: "Corporate Events",
      icon: <FaBuilding />,
      desc: "Professional catering for meetings, conferences, and corporate celebrations.",
      items: [
        {
          name: "Tea & Snacks",
          image:
            "https://images.herzindagi.info/image/2022/May/Snacks-For-Evening.jpg",
        },
        {
          name: "Executive Lunch Box",
          image:
            "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
        },
        {
          name: "Fruit Platter",
          image:
            "https://www.littlebroken.com/wp-content/uploads/2022/07/Fruit-Platter-14.jpg",
        },
        {
          name: "Mini Desserts",
          image:
            "https://i.pinimg.com/736x/06/af/ce/06afce295dd49c4a982dea49331fb159--dessert-tray-dessert-tables.jpg",
        },
      ],
    },
  ];

  const handleSelect = (service) => {
    setSelectedService(service);
  };

  return (
    <>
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

      <section className="bg-gradient-to-t from-gray-200 to-yellow-100 text-gray-200 py-16 px-6 md:px-12 lg:px-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold mb-3">
            <span className="text-yellow-500">SERVICES</span>
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            We provide premium food experiences — from cozy dinners to grand
            events. Choose your service to explore details.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left side: Services grid */}
          <div className="lg:w-1/2 grid sm:grid-cols-2 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                onClick={() => handleSelect(service)}
                className={`bg-[#1e1e22] p-6 rounded-xl text-center cursor-pointer transition-all duration-300 border ${selectedService?.id === service.id
                    ? "border-yellow-500 scale-105"
                    : "border-transparent hover:border-yellow-500 hover:scale-105"
                  }`}
              >
                <div className="text-4xl text-yellow-500 mb-3 mx-auto">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>

          {/* Right side: Selected Service Details */}
          <div className="lg:w-1/2 bg-[#1b1b1f] rounded-2xl p-8 shadow-xl">
            {selectedService ? (
              <>
                <h3 className="text-3xl font-bold text-yellow-500 mb-3 text-center lg:text-left">
                  {selectedService.title}
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-6 text-center lg:text-left">
                  {selectedService.desc}
                </p>

                {/* 4 food items grid */}
                <div className="grid sm:grid-cols-2 gap-6">
                  {selectedService.items.map((item, index) => (
                    <div
                      key={index}
                      className="bg-[#262626] rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-40 w-full object-cover"
                      />
                      <div className="p-3 text-center">
                        <h4 className="text-yellow-400 font-semibold">
                          {item.name}
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-gray-400 text-lg text-center">
                Click a service on the left to see available items here.
              </p>
            )}
          </div>
        </div>
      </section>

      <Footer/>

    </>
  );
};

export default Service;
