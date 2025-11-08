import React, { useContext } from "react";
// import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    alert("✅ Payment Successful! Thank you for shopping with VibeCommerce 💳");
    clearCart();
    navigate("/");
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6 text-center">Checkout</h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-600">Your cart is empty 🛒</p>
      ) : (
        <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow">
          {cartItems.map((item) => (
            <div key={item._id} className="flex justify-between items-center border-b py-4">
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.title} className="w-16 h-16 rounded" />
                <div>
                  <h2 className="text-lg font-semibold">{item.title}</h2>
                  <p className="text-sm text-gray-500">${item.price}</p>
                </div>
              </div>
              <p className="text-md font-semibold">Qty: {item.quantity}</p>
            </div>
          ))}

          <div className="text-right mt-6">
            <h2 className="text-xl font-semibold">Total: ${totalPrice}</h2>
            <button
              onClick={handleCheckout}
              className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition"
            >
              Confirm & Pay
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
