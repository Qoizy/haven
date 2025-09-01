import React from "react";

const Testimonials = () => {
  return (
    <section className="text-white px-6 py-10">
      <div className="max-w-5xl mx-auto flex flex-col lg:flex-row lg:items-start items-center gap-12">
        <div className="lg:w-1/2">
          <h1 className="text-3xl md:text-4xl font-bold mb-6">What Our Members Say</h1>
          <p className="text-xl mb-8">
            Every detail of Haven is designed to help you work smarter, feel
            calmer, and get more done without distraction.
          </p>

          <button className="bg-[#b79259] hover:bg-[#cda869] rounded-full font-semibold px-8 py-3 rounded-full transition-colors duration-300">
            Join the Community
          </button>
        </div>

        <div className="lg:w-1/2 relative">
          <div className="bg-[#1a1a1a] p-6 rounded-lg border-l-4 border-[#b79259] mb-4 ml-0 max-w-md">
            <h3 className="text-xl font-bold mb-4">
              Sophia, M., Marketing Consultant
            </h3>
            <p className="text-gray-300">
              "I used to dread video calls in noisy cafés. Now, I have a
              professional space where I can focus, meet clients, and actually
              enjoy working."
            </p>
          </div>

          <div className="bg-[#1a1a1a] p-8 rounded-lg border-l-4 border-[#b79259] mb-4 md:ml-12 max-w-md">
            <h3 className="text-xl font-bold mb-4">
              Liam, K., Freelance Designer
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              <span className="font-semibold">Haven</span> has completely
              changed the way i work. The atmosphere is calm, the internet is
              fast, and i get more done in 4 hours more than in an entire day at
              home.
            </p>
          </div>

          <div className="bg-[#1a1a1a] p-8 rounded-lg border-l-4 border-[#b79259] md:ml-6 max-w-md">
            <h3 className="text-xl font-bold mb-4">
              Oreoluwa, B., Content Writer
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              <span className="font-semibold">Haven</span> has completely
              changed the way i work. The atmosphere is calm, the internet is
              fast, and i get more done in 4 hours more than in an entire day at
              home.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
