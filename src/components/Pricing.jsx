import React from "react";

const Pricing = () => {
  return (
    <div className="bg-black text-white py-16 px-6" id="pricing">
      <div className="max-w-6xl mx-auto text-center ">
        <h2 className="text-red-600 text-xl font-semibold mb-4">
          Pricing Plans
        </h2>

        <h3 className="text-4xl md:text-5xl font-bold mb-4 uppercase font-roboto ">
          Choose Your <span className="text-red-600">Plan</span>
        </h3>
        <p className="text-[#b0b0b0] text-xl mb-12">
          Choose a plan that fits your fitness journey.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Basic Plan */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 transform transition duration-300">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Basic</h3>
            <p className="text-4xl font-bold text-red-600 mb-6">
              $19<span className="text-lg">/mo</span>
            </p>
            <ul className="text-gray-600 space-y-3 mb-6">
              <li>✅ Gym floor & equipment access</li>
              <li>✅ Free locker & shower access</li>
              <li>✅ 1 free fitness assessment</li>
              <li>✅ Open 7 days a week</li>
            </ul>
            <button className="cursor-pointer w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition">
              Get Started
            </button>
          </div>

          {/* Standard Plan (Highlighted) */}
          <div className="bg-red-600 text-white rounded-2xl shadow-xl p-8 lg:scale-105 relative">
            <span className="absolute top-0 right-0 bg-yellow-400 text-black text-sm font-bold px-3 py-1 rounded-bl-lg">
              Most Popular
            </span>
            <h3 className="text-2xl font-semibold mb-4">Standard</h3>
            <p className="text-4xl font-bold mb-6">
              $39<span className="text-lg">/mo</span>
            </p>
            <ul className="space-y-3 mb-6 ">
              <li>✅ Everything in Basic</li>
              <li>✅ 3 Group Classes / week</li>
              <li>✅ Access to cardio & weight areas</li>
              <li>✅ Discount on personal training</li>
            </ul>
            <button className="cursor-pointer w-full bg-white text-red-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Get Started
            </button>
          </div>

          {/* Premium Plan */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 transform transition duration-300">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Premium
            </h3>
            <p className="text-4xl font-bold text-red-600 mb-6">
              $69<span className="text-lg">/mo</span>
            </p>
            <ul className="text-gray-600 space-y-3 mb-6">
              <li>✅ Everything in Standard</li>
              <li>✅ Unlimited Group Classes</li>
              <li>✅ 5 Personal Training Sessions / month</li>
              <li>✅ Nutrition & Diet Consultation</li>
              <li>✅ Priority customer support</li>
            </ul>
            <button className="cursor-pointer w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
