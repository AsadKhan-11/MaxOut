import React, { useEffect, useState } from "react";
import { CgClose } from "react-icons/cg";
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        // change 50px to when you want it to trigger
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        isScrolled ? "bg-black/80 shadow-md" : "bg-transparent"
      }`}
    >
      <nav className="flex items-center justify-between py-4 px-4 md:px-10 text-white">
        <h1 className="text-red-600 font-bold text-3xl font-spectral">
          MaxOut
        </h1>
        {/* Desktop view */}
        <div className="hidden lg:flex items-center space-x-15">
          <ul className=" flex space-x-12 text-xl">
            <li className=" hover:text-red-600 transition-all duration-300 cursor-pointer">
              <a href="#home"> Home </a>
            </li>
            <li className=" hover:text-red-600 transition-all duration-300 cursor-pointer">
              <a href="#about"> About Us </a>
            </li>
            <li className=" hover:text-red-600 transition-all duration-300 cursor-pointer">
              <a href="#pricing"> Pricing </a>
            </li>
            <li className=" hover:text-red-600 transition-all duration-300 cursor-pointer">
              <a href="#testimonials"> Testimonials</a>
            </li>
          </ul>
          <a href="#contact">
            <button className="btn px-4 py-3">Get a Quote</button>
          </a>
        </div>
        {/* Mobile view */}
        <div className="lg:hidden flex items-center">
          <button
            className="text-white focus:outline-none"
            onClick={() => setIsOpen(true)}
          >
            <GiHamburgerMenu className="text-2xl" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="z-50 absolute top-0 left-0 w-full h-screen flex space-y-6 flex-col items-center justify-center  bg-black/90 text-white p-8 pb-14 transition-all duration-200">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-3xl cursor-pointer hover:text-red-600 transition-colors duration-300"
            >
              <CgClose />
            </button>

            <ul className="flex flex-col items-center space-y-6 text-xl mt-16">
              <li className="hover:text-red-600 transition-all duration-300 cursor-pointer  text-center">
                <a href="#home"> Home </a>
              </li>
              <li className="hover:text-red-600 transition-all duration-300 cursor-pointer  text-center">
                <a href="#about"> About Us </a>
              </li>
              <li className="hover:text-red-600 transition-all duration-300 cursor-pointer  text-center">
                <a href="#pricing"> Pricing </a>
              </li>
              <li className="hover:text-red-600 transition-all duration-300 cursor-pointer  text-center">
                <a href="#testimonials"> Testimonials</a>
              </li>
            </ul>
            <a href="#contact">
              {" "}
              <button className="bg-red-600 text-white px-4 py-4 mt-4 text-lg font-semibold rounded-lg shadow-lg hover:bg-red-700 hover:scale-105 hover:cursor-pointer transform transition duration-300">
                Get a Quote
              </button>
            </a>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
