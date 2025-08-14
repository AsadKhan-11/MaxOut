import React from "react";

const Navbar = () => {
  return (
    <div className="absolute top-0 left-0 w-full z-50">
      <nav className="flex items-center justify-between py-4 px-4 md:px-10  text-white">
        <h1 className="text-red-600 font-bold text-3xl font-spectral">
          MaxOut
        </h1>
        {/* Desktop view */}
        <div className="hidden lg:flex items-center space-x-15">
          <ul className=" flex space-x-12 text-xl">
            <li className=" hover:text-red-600 transition-all duration-300 cursor-pointer">
              <a href="#"> Home </a>
            </li>
            <li className=" hover:text-red-600 transition-all duration-300 cursor-pointer">
              <a href="#"> About Us </a>
            </li>
            <li className=" hover:text-red-600 transition-all duration-300 cursor-pointer">
              <a href="#"> Pricing </a>
            </li>
            <li className=" hover:text-red-600 transition-all duration-300 cursor-pointer">
              <a href="#"> Testimonials</a>
            </li>
          </ul>

          <button className="bg-red-600 text-white px-4 py-4 text-lg font-semibold rounded-lg shadow-lg hover:bg-red-700 hover:scale-105 hover:cursor-pointer transform transition duration-300">
            Get a Quote
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
