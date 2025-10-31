// backend/routes/paymentRoute.js

const express = require("express");
const {
  createRazorpayOrder,
  verifyRazorpayPayment,
  getRazorpayKey,
  processCODOrder,
} = require("../controllers/paymentController");
const router = express.Router();
const { isAuthenticatedUser } = require("../middleware/auth");

// Razorpay Routes
router
  .route("/payment/razorpay/order")
  .post(isAuthenticatedUser, createRazorpayOrder);

router
  .route("/payment/razorpay/verify")
  .post(isAuthenticatedUser, verifyRazorpayPayment);

router.route("/razorpaykey").get(isAuthenticatedUser, getRazorpayKey);

// COD Route
router.route("/payment/cod").post(isAuthenticatedUser, processCODOrder);

module.exports = router;
