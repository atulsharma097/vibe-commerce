import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 px-6 py-16">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-6">
          About Vibe Commerce
        </h1>
        <p className="text-lg leading-relaxed mb-8">
          Welcome to <span className="font-semibold">Vibe Commerce</span> — your
          one-stop online store for all things tech, lifestyle, and style.  
          We bring you carefully curated products from trusted brands at the
          best prices possible. From smart gadgets and accessories to fitness
          gear and fashion essentials — we make shopping simple, stylish, and
          secure.
        </p>

        <div className="grid md:grid-cols-3 gap-8 text-left mt-12">
          <div className="bg-white shadow rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-blue-500 mb-2">
              🛍️ Our Mission
            </h2>
            <p>
              To create a seamless online shopping experience that’s fast,
              reliable, and enjoyable — connecting customers with products that
              truly enhance their lives.
            </p>
          </div>

          <div className="bg-white shadow rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-blue-500 mb-2">
              🚚 Fast Delivery
            </h2>
            <p>
              We ensure quick delivery and easy returns, making sure your
              shopping experience is smooth from checkout to doorstep.
            </p>
          </div>

          <div className="bg-white shadow rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-blue-500 mb-2">
              💬 Customer First
            </h2>
            <p>
              Our support team is always ready to help. Whether you have a
              question, concern, or feedback — we’re just one message away.
            </p>
          </div>
        </div>

        <p className="text-sm text-gray-500 mt-16">
          © {new Date().getFullYear()} Vibe Commerce. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default About;
