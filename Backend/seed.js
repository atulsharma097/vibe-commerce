import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

// ✅ Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/vibeCommerce", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected for Seeding"))
.catch(err => console.error("❌ MongoDB Connection Failed", err));

// ✅ Sample product data
const products = [
  {
    title: "Wireless Headphones",
    description: "Noise-cancelling over-ear headphones with deep bass and 30 hours battery life.",
    price: 99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
  },
  {
    title: "Smart Watch",
    description: "Track your health, notifications, and activities all day.",
    price: 129,
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b",
  },
  {
    title: "Bluetooth Speaker",
    description: "Portable waterproof speaker with deep bass and long battery.",
    price: 59,
    image: "https://images.unsplash.com/photo-1585386959984-a41552231693",
  },
  {
    title: "Gaming Mouse",
    description: "Ergonomic RGB gaming mouse with 7 programmable buttons.",
    price: 39,
    image: "https://images.unsplash.com/photo-1587202372775-98927a7d2b5c",
  },
  {
    title: "Mechanical Keyboard",
    description: "RGB backlit keyboard with blue switches for tactile feedback.",
    price: 89,
    image: "https://images.unsplash.com/photo-1555685812-4b943f1cb0eb",
  },
];

// ✅ Seed function
const seedProducts = async () => {
  try {
    await Product.deleteMany({});
    console.log("🧹 Old products cleared!");

    await Product.insertMany(products);
    console.log("🌱 Products seeded successfully!");

    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Error seeding data:", err);
    mongoose.connection.close();
  }
};

seedProducts();
