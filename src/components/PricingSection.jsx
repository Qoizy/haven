import React, { useState } from "react";

const PricingSection = () => {
  const [billingCycle, setBillingCycle] = useState("monthly");

  const pricingPlans = {
    monthly: {
      starter: "#50,000",
      pro: "#85,000",
      premium: "#150,000",
    },
    daily: {
      starter: "#2,000",
      pro: "#3,500",
      premium: "#6,000",
    },
  };

  return (
    <section className="text-white px-6 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Flexible plans that adapt to your schedule, your workflow, and the
            way you <br className="hidden md:block" /> work best.
          </p>

          <div className="inline-flex bg-gray-800 rounded-full p-1 md:mb-16">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-8 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                billingCycle === "monthly"
                  ? "bg-[#b79259] text-black"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("daily")}
              className={`px-8 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                billingCycle === "daily"
                  ? "bg-[#b79259] text-black"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              Daily
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:shadow-lg hover:shadow-[#b79259]/20 hover:-translate-y-2 group">
            <div className="bg-gray-700 group-hover:bg-[#b79259] group-hover:text-black text-gray-300 px-6 py-2 rounded-full text-sm font-medium mb-6 inline-block transition-colors duration-300">
              Starter
            </div>

            <div className="mb-6">
              <span className="text-4xl font-bold">
                {pricingPlans[billingCycle].starter}
              </span>
              {/* <span className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                /{billingCycle === "monthly" ? "monthly" : "daily"}
              </span> */}
            </div>

            <p className="text-gray-300 mb-8 group-hover:text-gray-100 transition-colors duration-300">
              Perfect for freelancers and remote workers who need an affordable
              yet professional space.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                "Access to shared workspace during business hours",
                "High-speed internet",
                "Complimentary tea & coffee",
                "Community networking events",
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-[#b79259] mr-3 group-hover:scale-125 transition-transform duration-300">
                    •
                  </span>
                  <span className="text-gray-300 group-hover:text-gray-100 transition-colors duration-300">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <button className="w-full bg-[#b79259] hover:bg-[#cda869] text-black font-semibold py-4 rounded-full transition-colors duration-300 group-hover:shadow-md group-hover:shadow-[#b79259]/50">
              Become a Member
            </button>
          </div>

          <div className="bg-gray-800 rounded-2xl p-8 md:bottom-14 border-2 border-[#b79259] transform md:scale-105 relative hover:shadow-xl hover:shadow-[#b79259]/30 hover:-translate-y-3 transition-all duration-300 group">
            {/* <div className="absolute px-4 py-2 transform -translate-x-1/2"> */}
            <div className="bg-[#b79259] group-hover:bg-black group-hover:text-[#b79259] text-black px-4 py-2 rounded-full text-sm font-medium mb-6 inline-block transition-colors duration-300">
              Pro Plan
            </div>
            {/* </div> */}

            <div className="mb-6">
              <span className="text-5xl font-bold text-[#b79259]">
                {pricingPlans[billingCycle].pro}
              </span>
              {/* <span className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                /{billingCycle === "monthly" ? "monthly" : "daily"}
              </span> */}
            </div>

            <p className="text-gray-300 mb-8 group-hover:text-gray-100 transition-colors duration-300">
              Ideal for small teams or individuals who want more flexibility and
              perks.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                "Reserved desk in a shared area",
                "Mail and package support",
                "Meeting room credits each month",
                "Priority support",
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-[#b79259] mr-3 group-hover:scale-125 transition-transform duration-300">
                    •
                  </span>
                  <span className="text-gray-300 group-hover:text-gray-100 transition-colors duration-300">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <button className="w-full bg-[#b79259] hover:bg-[#cda869] text-black font-semibold py-4 rounded-full transition-colors duration-300 group-hover:shadow-lg group-hover:shadow-[#b79259]/50">
              Unlock more Perks
            </button>
          </div>

          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:shadow-lg hover:shadow-[#b79259]/20 hover:-translate-y-2 group">
            <div className="bg-gray-700 group-hover:bg-[#b79259] group-hover:text-black text-gray-300 px-4 py-2 rounded-full text-sm font-medium mb-6 inline-block transition-colors duration-300">
              Premium Plan
            </div>

            <div className="mb-6">
              <span className="text-4xl font-bold">
                {pricingPlans[billingCycle].premium}
              </span>
              {/* <span className="text-gray-400">
                /{billingCycle === "monthly" ? "monthly" : "daily"}
              </span> */}
            </div>

            <p className="text-gray-300 mb-8 group-hover:text-gray-100 transition-colors duration-300">
              Perfect for freelancers and remote workers who need an affordable
              yet professional space.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                "Private office space",
                "Unlimited meeting room access",
                "Dedicated concierge service",
                "Complimentary snack and beverage all day",
              ].map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-[#b79259] mr-3 group-hover:scale-125 transition-transform duration-300">
                    •
                  </span>
                  <span className="text-gray-300 group-hover:text-gray-100 transition-colors duration-300">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <button className="w-full bg-[#b79259] hover:bg-[#cda869] text-black font-semibold py-4 rounded-full transition-colors duration-300 group-hover:shadow-md group-hover:shadow-[#b79259]/50">
              Experience premium Comfort
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
