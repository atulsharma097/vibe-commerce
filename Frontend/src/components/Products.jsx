import React, { useEffect, useState } from "react";
import axios from "axios";

const Products = ({ addToCart }) => {
  const [products, setProducts] = useState([]);
  const [addedItems, setAddedItems] = useState([]);

  // 🔹 Fetch products from backend API
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // 🔹 Handle Add to Cart
 const handleAddToCart = async (product) => {
  try {
    // ✅ Send to backend using "id" instead of "_id"
    await axios.post("http://localhost:5000/api/cart", {
      productId: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
    });

    // ✅ No need to normalize — already uses "id"
    addToCart(product);

    // ✅ Update added state by product.id
    setAddedItems((prev) => [...prev, product.id]);
  } catch (error) {
    console.error("Error adding to cart:", error);
  }
};


  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <h1 className="text-3xl font-bold text-center mb-10 text-blue-700">
        🛍️ Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-lg overflow-hidden border hover:shadow-lg transition-transform hover:-translate-y-1"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h2 className="text-lg font-semibold text-gray-800">
                {product.title}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {product.description}
              </p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-bold text-blue-600">
                  ${product.price}
                </span>
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={addedItems.includes(product.id)}
                  className={`${
                    addedItems.includes(product.id)
                      ? "bg-green-500 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700"
                  } text-white px-4 py-2 rounded-lg transition`}
                >
                  {addedItems.includes(product.id)
                    ? "Added ✅"
                    : "Add to Cart 🛒"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <p className="text-center text-gray-500 mt-20">
          Loading products... ⏳
        </p>
      )}
    </div>
  );
};

export default Products;
