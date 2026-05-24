const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// CONNECT TO MONGODB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected ✅"))
.catch((err) => console.log(err));

// PRODUCT SCHEMA
const productSchema = new mongoose.Schema({
  category: String,
  brand: String,
  name: String,
  price: Number,
  original: Number,
  discount: Number,
  rating: Number,
  reviews: Number,
  image: String,
  badge: String
});

const Product = mongoose.model("Product", productSchema);

// ── ROUTES ──
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');

app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

// HOME ROUTE
app.get("/", (req, res) => {
  res.send("ShopEase Backend Running 🚀");
});

// GET PRODUCTS
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// ADD PRODUCT
app.post("/products", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});