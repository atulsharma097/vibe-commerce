import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// ✅ Route to add your own custom product
router.post("/add", async (req, res) => {
  try {
    const { title, description, price, image } = req.body;

    if (!title || !description || !price || !image) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newProduct = new Product({ title, description, price, image });
    await newProduct.save();

    res.status(201).json({ message: "Product added successfully", product: newProduct });
  } catch (error) {
    res.status(500).json({ message: "Error adding product", error: error.message });
  }
});

// ✅ Seed route (for demo/testing)
router.post("/seed", async (req, res) => {
  try {
    const products = [
      {
        title: "Wireless Headphones",
        description: "Noise-cancelling over-ear headphones.",
        price: 99,
        image:
          "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=865",
      },
      {
        title: "Smart Watch",
        description: "Track your fitness and notifications.",
        price: 129,
        image:
          "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&q=80&w=865",
      },
    ];

    const inserted = await Product.insertMany(products);
    res.status(201).json(inserted);
  } catch (error) {
    res.status(500).json({ message: "Error seeding products", error: error.message });
  }
});

// ✅ Get all products
// ✅ Get all products (frontend-friendly format)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();

    // 🔹 Convert _id → id for React compatibility
    const formattedProducts = products.map((p) => ({
      id: p._id.toString(),
      title: p.title,
      description: p.description,
      price: p.price,
      image: p.image,
    }));

    res.json(formattedProducts);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
      error: error.message,
    });
  }
});


/// ✅ Delete a single product by ID
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully", deletedProduct });
  } catch (err) {
    res.status(500).json({ message: "Error deleting product", error: err.message });
  }
});


export default router;
