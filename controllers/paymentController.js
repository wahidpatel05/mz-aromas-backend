// backend/controllers/paymentController.js

const catchAsyncErrors = require("../middleware/catchAsyncErrors");
const Razorpay = require("razorpay");
const crypto = require("crypto");

// Initialize Razorpay only if keys are present
let razorpayInstance = null;

if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  razorpayInstance = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
  console.log("✅ Razorpay initialized successfully");
} else {
  console.warn(
    "⚠️  Razorpay keys not found. Payment features will be disabled."
  );
}

// Create Razorpay Order
exports.createRazorpayOrder = catchAsyncErrors(async (req, res, next) => {
  if (!razorpayInstance) {
    return res.status(500).json({
      success: false,
      message:
        "Razorpay is not configured. Please add Razorpay keys in config.env",
    });
  }

  const { amount } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid amount",
    });
  }

  const options = {
    amount: amount * 100, // amount in smallest currency unit (paise)
    currency: "INR",
    receipt: `receipt_${Date.now()}`,
    payment_capture: 1,
  };

  const order = await razorpayInstance.orders.create(options);

  res.status(200).json({
    success: true,
    order,
  });
});

// Verify Razorpay Payment
exports.verifyRazorpayPayment = catchAsyncErrors(async (req, res, next) => {
  if (!process.env.RAZORPAY_KEY_SECRET) {
    return res.status(500).json({
      success: false,
      message: "Razorpay secret key not configured",
    });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({
      success: false,
      message: "Missing payment verification parameters",
    });
  }

  const sign = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSign = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(sign.toString())
    .digest("hex");

  if (razorpay_signature === expectedSign) {
    res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      paymentId: razorpay_payment_id,
    });
  } else {
    res.status(400).json({
      success: false,
      message: "Invalid payment signature",
    });
  }
});

// Get Razorpay Key
exports.getRazorpayKey = catchAsyncErrors(async (req, res, next) => {
  if (!process.env.RAZORPAY_KEY_ID) {
    return res.status(500).json({
      success: false,
      message: "Razorpay key not configured",
    });
  }

  res.status(200).json({
    success: true,
    key: process.env.RAZORPAY_KEY_ID,
  });
});

// Process COD Order
exports.processCODOrder = catchAsyncErrors(async (req, res, next) => {
  res.status(200).json({
    success: true,
    message: "COD order confirmed",
    paymentInfo: {
      id: `COD_${Date.now()}`,
      status: "COD",
    },
  });
});
