import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/ecommerce_simple";

async function run() {
  await mongoose.connect(MONGO_URI, { dbName: "ecommerce_simple" });
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany([
      { name: "Laptop", price: 50000, image: "https://via.placeholder.com/300x200?text=Laptop" },
      { name: "Headphones", price: 1999, image: "https://via.placeholder.com/300x200?text=Headphones" },
      { name: "Smartwatch", price: 3999, image: "https://via.placeholder.com/300x200?text=Smartwatch" },
      { name: "Backpack", price: 1299, image: "https://via.placeholder.com/300x200?text=Backpack" }
    ]);
    console.log("Seeded products");
  } else {
    console.log("Already seeded");
  }
  await mongoose.disconnect();
}
run().catch(e => { console.error(e); process.exit(1); });
