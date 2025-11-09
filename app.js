// backend/app.js - COMPLETE FIXED VERSION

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
// 🔒 CORS Configuration - UPDATED FOR BOTH FRONTENDS
const allowedOrigins = [
  "https://mz-aromas-kromaapps.netlify.app",
  "https://mz-aromas-frontend.vercel.app",
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000",
];

const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps, Postman, curl)
    if (!origin) return callback(null, true);

    // Allow explicit allowed origins
    if (allowedOrigins.indexOf(origin) !== -1) {
      return callback(null, true);
    }

    // Allow any localhost / 127.0.0.1 origin during development (different ports)
    try {
      const url = new URL(origin);
      if (
        (url.hostname === "localhost" || url.hostname === "127.0.0.1") &&
        process.env.NODE_ENV !== "PRODUCTION"
      ) {
        return callback(null, true);
      }
    } catch (err) {
      // ignore parse errors
    }

    callback(new Error("Not allowed by CORS"));
  },
  credentials: true, // Important: Allow cookies and authentication headers
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS", "HEAD"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-Requested-With",
    "Accept",
    "Origin",
    "Access-Control-Request-Method",
    "Access-Control-Request-Headers",
  ],
  exposedHeaders: ["set-cookie", "Set-Cookie"],
  preflightContinue: false,
  optionsSuccessStatus: 204,
  maxAge: 86400, // 24 hours - cache preflight requests
};

// Apply CORS before any routes
app.use(cors(corsOptions));

// Handle preflight requests explicitly
app.options("/", cors(corsOptions));

// ----------------------------------------------------
// 🧩 Middleware Configuration
// Increase body limits to handle base64 images during development
app.use(express.json({ limit: "100mb" }));
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true, limit: "100mb" }));
app.use(
  fileUpload({
    limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
    abortOnLimit: true,
  })
);

// ----------------------------------------------------
// 🔧 Additional Security Headers
app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }

  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, PATCH, OPTIONS"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, X-Requested-With, Accept, Origin"
  );

  // Handle preflight
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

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
    allowedOrigins: allowedOrigins,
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
    allowedOrigins: allowedOrigins,
  });
});

// ----------------------------------------------------
// ⚠️ Global Error Middleware (Must be LAST)
app.use(errorMiddleware);

// ----------------------------------------------------
module.exports = app;
