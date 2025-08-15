import React from "react";
import { FiArrowDownRight } from "react-icons/fi";

const OurStory = () => {
  return (
    <section className="text-white px-6 py-16">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        <h2 className="text-4xl md:text-5xl font-bold flex items-center gap-3">
          Our Story <FiArrowDownRight className="inline-block" />
        </h2>

        <div>
          <p className="text-gray-300 leading-relaxed mb-4">
            After spending years working in noisy cafés, cluttered home offices
            and overstimulating co-working spaces, we realized something was
            missing. A space designed for deep focus, clarity and calm.
          </p>

          <p className="text-gray-300 leading-relaxed mb-4">
            That's why we created <span className="font-bold">Haven</span>. A
            workspace where every detail is intentional. From the lighting to
            the layout to the atmosphere and amenities, everything is designed
            to help you work better. Haven is more than a place to sit and work,
            it's a space for professionals who value peace, purpose and
            meaningful progress. It's the environment we needed and now,
            <span className="font-bold"> it is here for you.</span>
          </p>

          <button className="mt-4 bg-[#cda869] text-black font-semibold px-6 py-3 rounded-full hover:bg-[#b79259] transition">
            Read more about us
          </button>
        </div>
      </div>
    </section>
  );
};

export default OurStory;
