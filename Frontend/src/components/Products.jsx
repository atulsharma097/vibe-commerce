import React, { useEffect, useState } from "react";
import axios from "axios";
import { PackageSearch, ShoppingCart, CheckCircle, Loader2 } from "lucide-react";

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
    <div className="min-h-screen bg-black py-10 px-6">
      <div className="flex justify-center items-center gap-3 mb-10">
        <PackageSearch className="w-8 h-8 md:w-10 md:h-10 text-blue-400" />
        <h1 className="text-3xl font-bold text-center text-blue-400">
          Our Products
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="group bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 shadow-sm hover:shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-2 flex flex-col"
          >
            <div className="overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
              />
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <h2 className="text-lg font-semibold text-white line-clamp-1">
                {product.title}
              </h2>
              <p className="text-gray-400 text-sm mt-1 line-clamp-2 flex-grow">
                {product.description}
              </p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-bold text-blue-400">
                  ${product.price}
                </span>
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={addedItems.includes(product.id)}
                  className={`${
                    addedItems.includes(product.id)
                      ? "bg-green-500 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 active:scale-95"
                  } text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md`}
                >
                  {addedItems.includes(product.id) ? (
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle className="w-5 h-5" /> Added
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <ShoppingCart className="w-5 h-5" /> Add to Cart
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center text-gray-400 mt-20 flex flex-col items-center">
          <Loader2 className="w-10 h-10 animate-spin text-blue-500 mb-4" />
          <p>Loading products...</p>
        </div>
      )}
    </div>
  );
};

export default Products;
