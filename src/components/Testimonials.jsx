import React, { useState } from "react";
import Sara from "../assets/sara.jpg";
import James from "../assets/james.jpg";
import Emily from "../assets/emily.jpg";
import Daniel from "../assets/daniel.jpg";
const testimonials = [
  {
    id: 1,
    img: Sara,
    name: "Sarah Mitchell",
    feedback:
      "Joining this gym has been life-changing! The trainers are so supportive and the environment keeps me motivated every single day.",
  },
  {
    id: 2,
    img: James,
    name: "James Carter",
    feedback:
      "I've tried many fitness centers, but this one stands out with its personalized plans and modern equipment. Highly recommended!",
  },
  {
    id: 3,
    img: Emily,
    name: "Emily Rodriguez",
    feedback:
      "The community here is amazing! I not only improved my health but also made great friends who push me to do better.",
  },
  {
    id: 4,
    img: Daniel,
    name: "Daniel Lee",
    feedback:
      "Best gym experience I've ever had. Clean space, professional trainers, and programs that actually bring results.",
  },
];
const Testimonials = () => {
  const [activeData, setActiveData] = useState(testimonials[0]);

  return (
    <div className="bg-[#121212] text-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center space-y-5 ">
        <h2 className="text-red-600 text-xl font-semibold mb-4">
          Testimonials
        </h2>
        <h3 className="text-4xl md:text-5xl font-bold  mb-12 uppercase font-roboto ">
          What Our
          <span className="text-red-600"> Clients</span> Say
        </h3>
        <div className=" rounded-xl bg-red-600 p-4 text-start space-y-4">
          <div className="flex items-center space-x-4 ">
            <div className="  rounded-full overflow-hidden w-[80px] h-[80px] ">
              <img
                src={activeData.img}
                className="object-fill w-full h-full "
              />
            </div>
            <h2 className="font-semibold text-2xl">{activeData.name}</h2>
          </div>
          <p className="text-lg ">{activeData.feedback}</p>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
