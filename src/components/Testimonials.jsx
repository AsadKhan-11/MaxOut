import React, { useState } from "react";
import Sara from "../assets/Sara.jpg";
import James from "../assets/James.jpg";
import Emily from "../assets/Emily.jpg";
import Daniel from "../assets/Daniel.jpg";
const testimonials = [
  {
    id: 1,
    img: Sara,
    name: "Sarah Mitchell",
    firstName: "Sarah",
    feedback:
      "Joining this gym has been life-changing! The trainers are so supportive and the environment keeps me motivated every single day.",
  },
  {
    id: 2,
    img: James,
    name: "James Carter",
    firstName: "James",

    feedback:
      "I've tried many fitness centers, but this one stands out with its personalized plans and modern equipment. Highly recommended!",
  },
  {
    id: 3,
    img: Emily,
    name: "Emily Rodriguez",
    firstName: "Emily",

    feedback:
      "The community here is amazing! I not only improved my health but also made great friends who push me to do better.",
  },
  {
    id: 4,
    img: Daniel,
    name: "Daniel Lee",
    firstName: "Daniel",

    feedback:
      "Best gym experience I've ever had. Clean space, professional trainers, and programs that actually bring results.",
  },
];
const Testimonials = () => {
  const [activeData, setActiveData] = useState(testimonials[0]);

  const handleActiveData = (data) => {
    setActiveData(data);
  };

  return (
    <div className="bg-[#121212] text-white py-16 px-6 " id="testimonials">
      <div className="max-w-6xl mx-auto text-center space-y-10">
        <h2 className="text-red-600 text-xl font-semibold mb-4">
          Testimonials
        </h2>
        <h3 className="text-4xl md:text-5xl font-bold  mb-12 uppercase font-roboto ">
          What Our
          <span className="text-red-600"> Clients</span> Say
        </h3>
        <div className=" rounded-xl bg-red-600 p-4 text-start space-y-4">
          <div className="testimonial-container ">
            <div className="img-container">
              <img src={activeData.img} className="img-responsive" />
            </div>
            <h3 className="testimonial-name">{activeData.name}</h3>
          </div>
          <p className="text-lg ">{activeData.feedback}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {testimonials.map((data) => (
            <div
              key={data.id}
              className={`testimonial-container flex flex-col items-center justify-center p-4 rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer`}
              onClick={() => handleActiveData(data)}
            >
              {/* Line above */}
              <div
                className={`h-[4px] w-[50%] sm:w-full  mb-2 rounded ${
                  activeData.id === data.id ? "bg-yellow-400" : "bg-gray-300"
                }`}
              ></div>

              {/* Image */}
              <div className="img-container">
                <img
                  src={data.img}
                  alt={data.name}
                  className="img-responsive"
                />
              </div>

              {/* Name */}
              <h3 className="testimonial-name mt-2 ">{data.firstName}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
