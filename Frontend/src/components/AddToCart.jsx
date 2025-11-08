import React from "react";
import { Link } from "react-router-dom";

const AddToCart = ({ cartItems, addToCart, decreaseQuantity, removeFromCart }) => {
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ✅ Updated: Safe decrease function
  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      decreaseQuantity(item.id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">🛒 Your Cart</h1>
        <Link
          to="/products"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Continue Shopping
        </Link>
      </header>

      {cartItems.length === 0 ? (
        <div className="text-center text-gray-500 mt-20">
          <p className="text-lg">Your cart is empty 🛍️</p>
          <Link
            to="/products"
            className="text-blue-600 underline hover:text-blue-800"
          >
            Go add some products!
          </Link>
        </div>
      ) : (
        <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-md">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b py-4"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={item.thumbnail || item.image}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-md border"
                />
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">
                    {item.title}
                  </h2>
                  <p className="text-gray-600">${item.price}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                {/* ✅ Prevent going below 1 */}
                <button
                  onClick={() => handleDecrease(item)}
                  className={`px-3 py-1 rounded ${
                    item.quantity > 1
                      ? "bg-gray-200 hover:bg-gray-300"
                      : "bg-gray-100 cursor-not-allowed opacity-50"
                  }`}
                  disabled={item.quantity === 1}
                >
                  −
                </button>
                <span className="font-medium">{item.quantity}</span>
                <button
                  onClick={() => addToCart(item)}
                  className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>

              <div className="flex items-center space-x-4">
                <p className="font-semibold text-gray-700">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                {/* ✅ Delete button still works */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 hover:text-red-800 font-medium text-lg"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center mt-6 border-t pt-4">
            <h2 className="text-xl font-bold text-gray-800">Total:</h2>
            <p className="text-xl font-semibold text-blue-600">
              ${total.toFixed(2)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddToCart;
