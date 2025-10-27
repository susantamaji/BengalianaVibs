import React, { useState } from 'react'
import banner from "../assets/Home/banner.png"
import { NavLink } from 'react-router-dom'
import Footer from './Footer';



const teamMembers = [
  {
    name: 'Henry',
    role: 'Decoration Chef',
    image: 'https://images.stockcake.com/public/d/d/9/dd9d07a1-6b22-4159-ab66-082dd7e37429_large/smiling-professional-chef-stockcake.jpg', // Replace with actual image path
    // Using placeholder for demonstration. For actual usage, replace these with your chef images.
    // Example: image: '/images/henry-chef.jpg',
  },
  {
    name: 'Jemes Born',
    role: 'Executive Chef',
    image: 'https://img.freepik.com/premium-photo/portrait-professional-male-chef-business-pose_942559-16092.jpg', // Replace with actual image path
  },
  {
    name: 'Martin Hill',
    role: 'Kitchen Porter',
    image: 'https://img.freepik.com/premium-photo/culinary-mastery-talented-chef-action_1001955-1562.jpg', // Replace with actual image path
  },
  {
    name: 'Adam Smith',
    role: 'Head Chef',
    image: 'https://img.freepik.com/premium-photo/portrait-positive-toothy-chef-cook-beret_1077802-159663.jpg', // Replace with actual image path
  },
];


function About() {

  const [isContentExpanded, setIsContentExpanded] = useState(false);

  // Function to toggle the expanded content state
  const toggleContent = () => {
    setIsContentExpanded(!isContentExpanded);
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
        <div className="relative max-w-7xl  px-20 py-20 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl mt-[100px] font-bold mb-4 hover:text-cyan-500 transition duration-300">ABOUT US</h1>
          {/* Breadcrumb */}
          <p className="mt-4 text-sm font-bold">
            <a href="#" className="text-yellow-500 hover:underline"> <NavLink to={"/"}>Home</NavLink></a> /
            <span className="text-gray-300"><NavLink to={"/service"}>Our Services</NavLink></span>
          </p>
        </div>
      </section>


      <div className="max-w-6xl mx-auto  px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center lg:space-x-12">

          {/* Left Section: Image */}
          <div className="lg:w-1/2 mb-8 lg:mb-0">
            {/* Replace this div with your actual image component or tag */}
            <div className="h-96 bg-gray-200 rounded-lg overflow-hidden shadow-xl">
              {/* The image from your provided file */}
              <img
                src="https://imgmedia.lbb.in/media/2020/10/f2da956a-fb0e-4b64-9c63-382478bb1199.jpg" // **Replace this with the actual path to your image**
                alt="People enjoying a diverse meal outdoors"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>

          {/* Right Section: Content */}
          <div className="lg:w-1/2 p-6">
            <h2 className="text-5xl font-serif mb-6 text-gray-800 italic">
              Trusted By <span className="font-bold">2000 +</span> satisfied clients
            </h2>

            {/* Base Content */}
            <p className="mb-8 text-gray-600 leading-relaxed">
              Welcome everyone to বাঙালিয়ানাvibes, the best catering services in Kolkata. Through বাঙালিয়ানা Vibes, best Bengali caterer in Kolkata, we bring authentic Bengali cuisine, the taste of Bengal to every occasion.

              Bangalianavibes specializes in serving the taste of Bengal for all kinds of events. From intimate family functions to puja, housewarming parties, birthday parties, marriage or office meetings, and big corporate events, we serve the finest flavors of Bengal to your table for you and your guests creating unforgettable memories.

              We bring you with love the best taste of Bengal, Bengali heritage that will satisfy all your taste buds.
            </p>

            {/* Key Features Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 mb-10">
              {[
                "Fresh and Fast food Delivery",
                "24/7 Customer Support",
                "Easy Customization Options",
                "Delicious Deals for Delicious Meals"
              ].map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 text-gray-700 
                           transition duration-300 ease-in-out 
                           transform hover:scale-[1.02] hover:text-amber-600"
                >
                  <span className="text-amber-500 text-lg">›</span>
                  <p>{feature}</p>
                </div>
              ))}
            </div>

            {/* Button to show/hide extra content */}
            <button
              onClick={toggleContent}
              className="inline-flex items-center justify-center px-8 py-3 
                       border border-transparent text-base font-medium rounded-full 
                       text-white bg-amber-500 shadow-md 
                       hover:bg-amber-600 
                       focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 
                       transition duration-300 ease-in-out transform hover:-translate-y-0.5"
            >
              {isContentExpanded ? 'Hide Extra Content' : 'About Us →'}
            </button>

            {/* Extra Content - Conditional Rendering with Transition */}
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${isContentExpanded ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'
                }`}
            >
              <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                <h3 className="text-xl font-semibold mb-2 text-amber-800">Our Culinary Philosophy</h3>
                <p className="text-gray-700">
                  At **Bangaliana Vibes**, our passion is bringing the authentic, soulful flavors of Bengali cuisine to your table. We source the freshest ingredients to recreate traditional recipes passed down through generations. Our commitment is not just to food, but to an unforgettable cultural experience. Come, taste the true soul of Bengal!
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>


      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          {/* Section Heading */}
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-600 mb-2">
            Our Team
          </p>
          <h2 className="text-5xl font-serif text-gray-800 italic mb-12">
            We have experienced chef Team
          </h2>

          {/* Team Members Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="relative group bg-white rounded-lg shadow-lg overflow-hidden 
                         transition-all duration-300 ease-in-out 
                         transform hover:scale-[1.03] hover:shadow-xl"
              >
                {/* Image Container */}
                <div className="relative w-full h-80 sm:h-96 md:h-80 lg:h-96 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover 
                             transition-transform duration-300 ease-in-out 
                             group-hover:scale-105"
                  />

                  {/* Share Icon (Top Right) */}
                  <div className="absolute top-4 right-4 bg-white bg-opacity-75 rounded-full p-2 
                                shadow-md text-gray-700 
                                transition-opacity duration-300 ease-in-out 
                                opacity-0 group-hover:opacity-100 
                                transform group-hover:-translate-y-1">
                    {/* This is a simple SVG for a share icon. You can replace with a proper icon library. */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.516 3.999a3 3 0 11-.796.819m.796-.819L8.684 10.658m0 0a3 3 0 100-2.684m0 2.684L2.5 10.5l-.94-2.126C.856 7.6 1.764 6 3.636 6H13.5v-2c0-.55-.45-1-1-1h-2a1 1 0 01-1-1v-2c0-.55-.45-1-1-1h-2a1 1 0 01-1-1v-2c0-.55-.45-1-1-1H3.636C1.764 0 .856 1.6 2.5 1.5L8 4l2-2.5h2L18 2l2.5 3.5-3.5 1z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12h2.25C17.9 12 18 12.1 18 12.25v2.5c0 .15-.1.25-.25.25H15M15 12V9.75c0-.15.1-.25.25-.25H17.5M15 12v3M15 12h-2.25c-.15 0-.25.1-.25.25v2.5c0 .15.1.25.25.25H15M15 12V9.75c0-.15-.1-.25-.25-.25H12.5M15 12v-3M15 12h-3" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10.5a.5.5 0 11-1 0 .5.5 0 011 0zm0 3a.5.5 0 11-1 0 .5.5 0 011 0zm0 3a.5.5 0 11-1 0 .5.5 0 011 0zM21 12.5a.5.5 0 11-1 0 .5.5 0 011 0zM3 12.5a.5.5 0 11-1 0 .5.5 0 011 0z" />
                    </svg>

                  </div>
                </div>

                {/* Text Content */}
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-800 group-hover:text-amber-600 transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-gray-500">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <Footer />
    </div>
  )
}

export default About