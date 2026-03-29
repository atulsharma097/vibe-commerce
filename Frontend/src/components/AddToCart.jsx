import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, ShoppingBag, Trash2, Plus, Minus } from "lucide-react";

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
    <div className="min-h-screen bg-black p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <ShoppingCart className="w-7 h-7" /> Your Cart
        </h1>
        <Link
          to="/products"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 hover:shadow-md hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
        >
          Continue Shopping
        </Link>
      </header>

      {cartItems.length === 0 ? (
        <div className="text-center text-gray-400 mt-20">
          <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-gray-500" />
          <p className="text-lg">Your cart is empty</p>
          <Link
            to="/products"
            className="text-blue-600 underline hover:text-blue-800"
          >
            Go add some products!
          </Link>
        </div>
      ) : (
        <div className="max-w-5xl mx-auto bg-gray-900 border border-gray-800 p-6 rounded-lg shadow-md">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b border-gray-800 py-4 px-4 hover:bg-gray-800 transition-colors duration-300 rounded-lg"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={item.thumbnail || item.image}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-md border"
                />
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {item.title}
                  </h2>
                  <p className="text-gray-400">${item.price}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                {/* ✅ Prevent going below 1 */}
                <button
                  onClick={() => handleDecrease(item)}
                  className={`px-3 py-1 rounded transition-all duration-200 active:scale-90 ${
                    item.quantity > 1
                      ? "bg-gray-800 text-white hover:bg-gray-700 cursor-pointer"
                      : "bg-gray-800 text-gray-500 cursor-not-allowed opacity-50"
                  }`}
                  disabled={item.quantity === 1}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-medium text-white">{item.quantity}</span>
                <button
                  onClick={() => addToCart(item)}
                  className="bg-gray-800 text-white px-3 py-1 rounded hover:bg-gray-700 transition-all duration-200 active:scale-90"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center space-x-4">
                <p className="font-semibold text-gray-200">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
                {/* ✅ Delete button still works */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-400 hover:bg-red-900/30 p-2 rounded-full font-medium text-lg transition-all duration-300 active:scale-90"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center mt-6 border-t border-gray-800 pt-4">
            <h2 className="text-xl font-bold text-white">Total:</h2>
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
