// backend/app.js

const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const fileUpload = require("express-fileupload");
const path = require("path");
const cors = require("cors");
const errorMiddleware = require("./middleware/error");

// Middleware
app.use(express.json({ limit: "50mb" }));
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true, limit: "50mb" }));
app.use(fileUpload());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);

// Route Imports
const product = require("./routes/productRoute");
const user = require("./routes/userRoute");
const order = require("./routes/orderRoute");
const category = require("./routes/categoryRoute");
const payment = require("./routes/paymentRoute");
const wishlist = require("./routes/wishlistRoute");

// API Routes
app.use("/api/v1", product);
app.use("/api/v1", user);
app.use("/api/v1", order);
app.use("/api/v1", category);
app.use("/api/v1", payment);
app.use("/api/v1", wishlist);

// Root route for testing
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Aroma E-commerce API is running! 🚀",
    version: "1.0.0",
    endpoints: {
      categories: "/api/v1/categories",
      products: "/api/v1/products",
      users: "/api/v1/register | /api/v1/login",
      orders: "/api/v1/order/new",
      payment: "/api/v1/payment/razorpay/order",
      wishlist: "/api/v1/wishlist",
    },
  });
});

// Middleware for Errors (must be last)
app.use(errorMiddleware);

module.exports = app;
