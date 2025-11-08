import express from "express";
import CartItem from "../models/CartItem.js";

const router = express.Router();

// ✅ Add item to cart
router.post("/", async (req, res) => {
  try {
    const { productId, title, price, image } = req.body;

    if (!productId || !price) {
      return res.status(400).json({ message: "Product ID and price are required" });
    }

    const newItem = new CartItem({
      productId,
      quantity: 1,
      totalPrice: price,
    });

    await newItem.save();
    res.status(201).json({ message: "Added to cart", item: newItem });
  } catch (error) {
    console.error("Error adding to cart:", error);
    res.status(500).json({ message: "Error adding to cart", error: error.message });
  }
});

export default router;
