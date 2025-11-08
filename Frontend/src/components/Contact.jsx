import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 px-6 py-16">
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-blue-600 mb-3">
            Contact Us
          </h1>
          <p className="text-lg text-gray-600">
            Have a question or feedback? We’d love to hear from you!
          </p>
        </div>

        {/* Contact Info + Form */}
        <div className="grid md:grid-cols-2 gap-10 bg-white shadow rounded-2xl p-8">
          {/* Left side: Info */}
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-blue-500">
              Get in Touch
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our team is always happy to help you with inquiries, orders, or
              product information. Reach out through our contact form or via
              the details below.
            </p>

            <ul className="space-y-4 text-gray-700">
              <li>
                📍 <span className="font-medium">Address:</span> 123 Market
                Street, New Delhi, India
              </li>
              <li>
                📞 <span className="font-medium">Phone:</span> +91 98765 43210
              </li>
              <li>
                📧 <span className="font-medium">Email:</span>{" "}
                support@vibecommerce.com
              </li>
            </ul>

            <div className="mt-8">
              <h3 className="font-semibold text-blue-500 mb-2">
                Business Hours
              </h3>
              <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>

          {/* Right side: Form */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col space-y-4"
          >
            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Footer note */}
        <p className="text-center text-gray-500 text-sm mt-10">
          © {new Date().getFullYear()} Vibe Commerce — All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Contact;
