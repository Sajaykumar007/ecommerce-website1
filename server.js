import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ecommerce_simple";

// DB connect
mongoose.connect(MONGO_URI, { dbName: "ecommerce_simple" })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err.message));

// Routes
app.get("/", (_req, res) => res.json({ message: "E-commerce API up" }));

// Get products
app.get("/products", async (_req, res) => {
  const products = await Product.find().lean();
  res.json(products);
});

// Add product
app.post("/products", async (req, res) => {
  try {
    const created = await Product.create(req.body);
    res.status(201).json(created);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Seed (dev helper)
app.post("/seed", async (_req, res) => {
  const count = await Product.countDocuments();
  if (count > 0) return res.json({ ok: true, message: "Already seeded", count });
  await Product.insertMany([
    { name: "Laptop", price: 50000, image: "https://via.placeholder.com/300x200?text=Laptop" },
    { name: "Headphones", price: 1999, image: "https://via.placeholder.com/300x200?text=Headphones" },
    { name: "Smartwatch", price: 3999, image: "https://via.placeholder.com/300x200?text=Smartwatch" },
    { name: "Backpack", price: 1299, image: "https://via.placeholder.com/300x200?text=Backpack" }
  ]);
  res.json({ ok: true, message: "Seeded products" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
