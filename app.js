// backend/app.js - FIXED VERSION

const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const fileUpload = require("express-fileupload");
const cors = require("cors");
const errorMiddleware = require("./middleware/error");

// ----------------------------------------------------
// 🌐 Load environment variables (.env file)
if (process.env.NODE_ENV !== "PRODUCTION") {
  require("dotenv").config({ path: "./config/config.env" });
}

// ----------------------------------------------------
// 🧩 Middleware Configuration
app.use(express.json({ limit: "50mb" }));
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true, limit: "50mb" }));
app.use(fileUpload());

// ----------------------------------------------------
// 🔒 CORS Configuration - YE BILKUL SAHI HAI
const corsOptions = {
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true, // Important: Allow cookies
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  exposedHeaders: ["set-cookie"],
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

// Handle preflight requests for all routes
app.options("/", cors(corsOptions));

// ----------------------------------------------------
// 🛣️ Route Imports
const product = require("./routes/productRoute");
const user = require("./routes/userRoute");
const order = require("./routes/orderRoute");
const category = require("./routes/categoryRoute");
const payment = require("./routes/paymentRoute");
const wishlist = require("./routes/wishlistRoute");

// ----------------------------------------------------
// 🚀 API Routes
app.use("/api/v1", product);
app.use("/api/v1", user);
app.use("/api/v1", order);
app.use("/api/v1", category);
app.use("/api/v1", payment);
app.use("/api/v1", wishlist);

// ----------------------------------------------------
// 💡 Root Route for Quick API Info
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "MZ Aromas API is running perfectly! 🚀",
    version: "1.0.0",
    environment: process.env.NODE_ENV || "DEVELOPMENT",
    frontend: process.env.FRONTEND_URL || "http://localhost:5173",
    timestamp: new Date().toISOString(),
    endpoints: {
      health: "/api/v1/health",
      categories: "/api/v1/categories",
      products: "/api/v1/products",
      users: "/api/v1/register | /api/v1/login",
      orders: "/api/v1/order/new",
      payment: "/api/v1/payment/razorpay/order",
      wishlist: "/api/v1/wishlist",
    },
  });
});

// ----------------------------------------------------
// 🩺 Health Check Endpoint
app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is working perfectly! 🚀",
    timestamp: new Date().toISOString(),
    cors: "enabled",
    frontend: process.env.FRONTEND_URL || "http://localhost:5173",
  });
});

// ----------------------------------------------------
// ⚠️ Global Error Middleware (Must be LAST)
app.use(errorMiddleware);

// ----------------------------------------------------
module.exports = app;
