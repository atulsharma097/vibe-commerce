import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = ({ cartCount = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        {/* ==== Left: Logo ==== */}
        <Link
          to="/"
          className="text-2xl font-extrabold text-blue-600 tracking-wide hover:text-blue-700"
        >
          Vibe Commerce 🦾
        </Link>

        {/* ==== Mobile Menu Button ==== */}
        <button
          className="md:hidden text-2xl text-gray-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✖" : "☰"}
        </button>

        {/* ==== Center: Search Bar (hidden on mobile) ==== */}
        <div className="hidden md:flex flex-1 mx-8">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full border border-gray-300 rounded-full px-4 py-2 pl-10 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
          </div>
        </div>

        {/* ==== Right: Desktop Links ==== */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-gray-700 font-medium hover:text-blue-600">
            Home
          </Link>
          <Link
            to="/products"
            className="text-gray-700 font-medium hover:text-blue-600"
          >
            Products
          </Link>
          <Link
            to="/about"
            className="text-gray-700 font-medium hover:text-blue-600"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="text-gray-700 font-medium hover:text-blue-600"
          >
            Contact
          </Link>

          {/* 🛒 Cart Icon */}
          <Link
            to="/Addtocart"
            className="relative text-gray-700 font-semibold hover:text-blue-600"
          >
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
                {cartCount}
              </span>
            )}
          </Link>

          {/* ✅ Checkout Button */}
          <Link
            to="/checkout"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-medium"
          >
            Checkout
          </Link>
        </div>
      </nav>

      {/* ==== Mobile Menu ==== */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-inner">
          <div className="flex flex-col items-start space-y-3 px-6 py-4">
            {/* Search Bar */}
            <div className="relative w-full mb-2">
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full border border-gray-300 rounded-full px-4 py-2 pl-10 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
            </div>

            <Link
              to="/"
              className="block text-gray-700 font-medium hover:text-blue-600"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/products"
              className="block text-gray-700 font-medium hover:text-blue-600"
              onClick={() => setIsOpen(false)}
            >
              Products
            </Link>
            <Link
              to="/about"
              className="block text-gray-700 font-medium hover:text-blue-600"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block text-gray-700 font-medium hover:text-blue-600"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>

            {/* Cart + Checkout on Mobile */}
            <div className="flex items-center justify-between w-full mt-4">
              <Link
                to="/Addtocart"
                className="relative text-gray-700 font-semibold hover:text-blue-600"
                onClick={() => setIsOpen(false)}
              >
                🛒 Cart
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
                    {cartCount}
                  </span>
                )}
              </Link>

              <Link
                to="/checkout"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-medium"
                onClick={() => setIsOpen(false)}
              >
                Checkout
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
