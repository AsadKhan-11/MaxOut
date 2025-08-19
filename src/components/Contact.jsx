import React from "react";

const Contact = () => {
  return (
    <div className="relative bg-black z-0 text-white py-16 px-6" id="contact">
      <div className="relative z-10 max-w-6xl mx-auto text-center space-y-10">
        <h2 className="text-red-600 text-xl font-semibold mb-4">Get a Quote</h2>
        <h3 className="text-4xl md:text-5xl font-bold  mb-12 uppercase font-roboto ">
          Contact <span className="text-red-600"> Us</span>
        </h3>
        <div className=" max-w-[350px] mx-auto bg-red-600 rounded-2xl p-6 space-y-4">
          <div className="contact-container">
            <label htmlFor="" className="contact-label">
              Name
            </label>
            <input
              type="text"
              placeholder="Your full name"
              className=" contact-input"
            />
          </div>
          <div className="contact-container">
            <label htmlFor="" className="contact-label">
              Email
            </label>
            <input
              type="email"
              placeholder="hello@example.com"
              className=" contact-input"
            />
          </div>

          <div className="contact-container">
            <label htmlFor="" className="contact-label">
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
              placeholder="123-456-7890"
              required
              className=" contact-input"
            />
          </div>
          <div className="contact-container">
            <label htmlFor="" className="contact-label">
              Message
            </label>
            <textarea
              type="textarea"
              placeholder="Your message"
              className=" w-full bg-white text-black p-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
              rows={4}
              cols={50}
            />
          </div>
          <button className="btn px-4 py-4 ">
            <div> Send Message</div>
          </button>
        </div>
      </div>
      {/* <div
        className="absolute w-full h-full top-0 left-0 opacity-10 z-9999 bg-no-repeat bg-cover bg-top"
        style={{ backgroundImage: `url(${bg})` }}
      ></div> */}
    </div>
  );
};

export default Contact;
