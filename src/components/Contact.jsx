import React from "react";
import bg from "../assets/freak.jpg";
import { IoIosSend } from "react-icons/io";

const Contact = () => {
  return (
    <div className="relative bg-black z-0 text-white py-16 px-6" id="contact">
      {/*  Background image with opacity */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: `url(${bg})` }}
      ></div>

      {/* Content on top */}
      <div className="relative z-10 max-w-6xl mx-auto text-center space-y-10">
        <h2 className="text-red-600 text-xl font-semibold mb-4">Get a Quote</h2>
        <h3 className="text-4xl md:text-5xl font-bold mb-12 uppercase font-roboto">
          Contact <span className="text-red-600"> Us</span>
        </h3>
        <div className="max-w-[350px] mx-auto bg-red-600/60 rounded-2xl p-6 space-y-4">
          <div className="contact-container">
            <label className="contact-label">Name</label>
            <input
              required
              type="text"
              placeholder="Your full name"
              className="contact-input"
            />
          </div>
          <div className="contact-container">
            <label className="contact-label">Email</label>
            <input
              required
              type="email"
              placeholder="hello@example.com"
              className="contact-input"
            />
          </div>
          <div className="contact-container">
            <label className="contact-label">Phone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="123-456-7890"
              required
              className="contact-input"
            />
          </div>
          <div className="contact-container">
            <label className="contact-label">Message</label>
            <textarea
              required
              placeholder="Your message"
              className="w-full bg-white text-black p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
              rows={4}
            />
          </div>
          <button className="btn px-4 py-4">
            <div className="flex items-center gap-2">
              <IoIosSend /> Send Message
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
