import React, { useState } from 'react'
import Footer from "./Footer";
import banner from "../assets/Home/banner.png"
import { NavLink } from 'react-router-dom';

const allMenuItems = [
  {
    id: 1,
    category: 'Starter',
    name: 'Paneer',
    description: 'Consectetur adipisicing elit, sed dwso eiusmod tempor incididunt ut labore.',
    price: '$90',
    image: 'https://i.pinimg.com/originals/19/1c/4e/191c4eff8c397430a92e09878145cc4a.jpg', // Replace with actual image path
  },
  {
    id: 2,
    category: 'Starter',
    name: 'Sabudana Tikki',
    description: 'Consectetur adipisicing elit, sed dwso eiusmod tempor incididunt ut labore.',
    price: '$90',
    image: 'https://cdn.shopify.com/s/files/1/0612/7747/0942/articles/Is_Sabudana_Good_For_Weight_Loss_Know_It_s_Benefits..jpg?v=1671802658', // Replace with actual image path
  },
  {
    id: 3,
    category: 'Starter',
    name: 'Bacon',
    description: 'Consectetur adipisicing elit, sed dwso eiusmod tempor incididunt ut labore.',
    price: '$90',
    image: 'https://i2.wp.com/www.downshiftology.com/wp-content/uploads/2019/02/How-to-Cook-Bacon-in-the-Oven-12.jpg', // Replace with actual image path
  },
  {
    id: 4,
    category: 'Starter',
    name: 'Blooming',
    description: 'Consectetur adipisicing elit, sed dwso eiusmod tempor incididunt ut labore.',
    price: '$90',
    image: 'https://img.freepik.com/premium-photo/tempura-with-pickled-ginger-wasabi_1114068-31471.jpg?w=826', // Replace with actual image path
  },
  {
    id: 5,
    category: 'Main Course',
    name: 'Sweet Potato',
    description: 'Consectetur adipisicing elit, sed dwso eiusmod tempor incididunt ut labore.',
    price: '$90',
    image: 'https://cookieandkate.com/images/2021/09/how-to-bake-sweet-potatoes.jpg', // Replace with actual image path
  },
  {
    id: 6,
    category: 'Main Course',
    name: 'Pizza',
    description: 'Consectetur adipisicing elit, sed dwso eiusmod tempor incididunt ut labore.',
    price: '$90',
    image: 'https://tse2.mm.bing.net/th/id/OIP.v3mGmW4rrFSHxOl403YS2gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3', // Replace with actual image path
  },
  {
    id: 7,
    category: 'Main Course',
    name: 'Chicken',
    description: 'Consectetur adipisicing elit, sed dwso eiusmod tempor incididunt ut labore.',
    price: '$90',
    image: 'https://itsgoa.com/wp-content/uploads/2022/02/opt__aboutcom__coeus__resources__content_migration__simply_recipes__uploads__2010__06__tandoori-chicken-horiz-a-1600-a92053df1c764ee1beaa91ae6383dcfd-1-1.jpg', // Replace with actual image path
  },
  {
    id: 8,
    category: 'Main Course',
    name: 'Sweet', // Assuming "Sweet" could also be a Main Course item, or you might have a dedicated "Desserts" category
    description: 'Consectetur adipisicing elit, sed dwso eiusmod tempor incididunt ut labore.',
    price: '$90',
    image: 'https://tb-static.uber.com/prod/image-proc/processed_images/4449808f24d45adceec2c5482743cb98/885ba8620d45ab36746a0e8c7b85ee66.jpeg', // Replace with actual image path
  },
  {
    id: 9,
    category: 'Drinks',
    name: 'Mango Lassi',
    description: 'A refreshing traditional Indian yogurt drink.',
    price: '$20',
    image: 'https://i.pinimg.com/originals/28/08/27/280827a5e85c3c3b929e0bacde967c74.jpg',
  },
  {
    id: 10,
    category: 'Drinks',
    name: 'Masala Chai',
    description: 'Spiced Indian tea, perfect any time of day.',
    price: '$15',
    image: 'https://i.pinimg.com/originals/d2/f4/4e/d2f44e914953834cd4784f8497f8bee6.jpg',
  },
  {
    id: 11,
    category: 'Offers',
    name: 'Family Platter',
    description: 'A great selection of starters and main courses for the whole family.',
    price: '$150',
    image: 'https://images.nandos.co.za/MW_IMAGES/d5e0a285-543f-4fdd-bc58-73aa4b1f8b31',
  },
  {
    id: 12,
    category: 'Our Special',
    name: 'Biryani Delight',
    description: 'Our signature slow-cooked Basmati rice with marinated meat and spices.',
    price: '$110',
    image: 'https://tse2.mm.bing.net/th/id/OIP.S0JhIRIQKNFs_i64QxDrgQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
  },
  // Add more items for other categories
];
function Menu() {
  const [activeCategory, setActiveCategory] = useState('Starter');

  const categories = [...new Set(allMenuItems.map(item => item.category))];

  const filteredMenuItems = allMenuItems.filter(item => item.category === activeCategory);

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
          <h1 className="text-4xl md:text-5xl mt-[100px] font-bold mb-4 hover:text-yellow-500 transition duration-300">OUR MENU</h1>
          {/* Breadcrumb */}
          <p className="mt-4 text-sm font-bold">
            <a href="#" className="text-yellow-500 hover:underline"> <NavLink to={"/contact"}>Contact</NavLink></a> /
            <span className="text-gray-300"><NavLink to={"/service"}>Our Services</NavLink></span>
          </p>
        </div>
      </section>

      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

          {/* Category Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`
                px-6 py-2 rounded-full text-base font-medium 
                transition-all duration-300 ease-in-out 
                ${activeCategory === category
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-800 hover:bg-amber-100 hover:text-amber-700'
                  }
              `}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
            {filteredMenuItems.map((item) => (
              <div
                key={item.id}
                className="flex items-start space-x-4 group p-4 rounded-lg transition-all duration-300 ease-in-out hover:bg-amber-50 hover:shadow-lg transform hover:scale-[1.01]"
              >
                {/* Item Image */}
                <div className="flex-shrink-0 w-16 h-16 rounded-full overflow-hidden border-2 border-amber-300">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                {/* Item Details */}
                <div className="flex-grow text-left">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="text-xl font-semibold text-gray-800 group-hover:text-amber-700 transition-colors duration-300">
                      {item.name}
                    </h3>
                    <span className="text-xl font-bold text-amber-600">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">
                    {item.description}
                  </p>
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

export default Menu