import React from "react";
import bg from "../assets/background5.jpg";

const AboutUs = () => {
  return (
    <div className="bg-[#121212] text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 py-5">
        {/* Text container */}
        <div className="order-2 md:order-1 flex flex-col justify-center px-6 py-12 md:px-10 space-y-6 text-center md:text-left">
          <h2 className="text-red-600 text-xl font-semibold">About Us</h2>
          <h3 className="uppercase text-4xl md:text-5xl font-bold font-roboto">
            Begin your fitness story with{" "}
            <span className="text-red-600">MaxOut</span>
          </h3>
          <p className="text-gray-300">
            Founded in 2015, MaxOut Gym was built on one belief, fitness should
            be for everyone. We combine world-class equipment, expert coaching,
            and a motivating atmosphere to help you push past limits and achieve
            the impossible.
          </p>
          <button className="btn px-8 py-4 w-auto block">
            Meet Our Trainers
          </button>
        </div>

        {/* Image container */}
        <div className="order-1 md:order-2 hidden md:block">
          <img
            src={bg}
            alt="gym"
            className="w-full h-64 md:h-full object-cover object-center"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
