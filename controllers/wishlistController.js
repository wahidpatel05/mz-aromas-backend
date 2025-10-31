// backend/controllers/wishlistController.js

const Wishlist = require("../models/wishlistModel");
const Product = require("../models/productModel");
const ErrorHandler = require("../utils/errorhandler");
const catchAsyncErrors = require("../middleware/catchAsyncErrors");

// Add Product to Wishlist
exports.addToWishlist = catchAsyncErrors(async (req, res, next) => {
  const { productId } = req.body;

  // Check if product exists
  const product = await Product.findById(productId);
  if (!product) {
    return next(new ErrorHandler("Product not found", 404));
  }

  // Find user's wishlist or create new
  let wishlist = await Wishlist.findOne({ user: req.user.id });

  if (!wishlist) {
    wishlist = await Wishlist.create({
      user: req.user.id,
      products: [{ product: productId }],
    });
  } else {
    // Check if product already in wishlist
    const isProductExist = wishlist.products.find(
      (item) => item.product.toString() === productId
    );

    if (isProductExist) {
      return next(new ErrorHandler("Product already in wishlist", 400));
    }

    wishlist.products.push({ product: productId });
    await wishlist.save();
  }

  res.status(200).json({
    success: true,
    message: "Product added to wishlist",
    wishlist,
  });
});

// Remove Product from Wishlist
exports.removeFromWishlist = catchAsyncErrors(async (req, res, next) => {
  const { productId } = req.params;

  const wishlist = await Wishlist.findOne({ user: req.user.id });

  if (!wishlist) {
    return next(new ErrorHandler("Wishlist not found", 404));
  }

  wishlist.products = wishlist.products.filter(
    (item) => item.product.toString() !== productId
  );

  await wishlist.save();

  res.status(200).json({
    success: true,
    message: "Product removed from wishlist",
    wishlist,
  });
});

// Get User's Wishlist
exports.getMyWishlist = catchAsyncErrors(async (req, res, next) => {
  const wishlist = await Wishlist.findOne({ user: req.user.id }).populate({
    path: "products.product",
    select: "name price discountPrice images ratings category slug",
  });

  if (!wishlist) {
    return res.status(200).json({
      success: true,
      products: [],
    });
  }

  res.status(200).json({
    success: true,
    products: wishlist.products,
  });
});

// Clear Wishlist
exports.clearWishlist = catchAsyncErrors(async (req, res, next) => {
  const wishlist = await Wishlist.findOne({ user: req.user.id });

  if (!wishlist) {
    return next(new ErrorHandler("Wishlist not found", 404));
  }

  wishlist.products = [];
  await wishlist.save();

  res.status(200).json({
    success: true,
    message: "Wishlist cleared successfully",
  });
});

// Check if Product in Wishlist
exports.checkWishlist = catchAsyncErrors(async (req, res, next) => {
  const { productId } = req.params;

  const wishlist = await Wishlist.findOne({ user: req.user.id });

  if (!wishlist) {
    return res.status(200).json({
      success: true,
      inWishlist: false,
    });
  }

  const isInWishlist = wishlist.products.some(
    (item) => item.product.toString() === productId
  );

  res.status(200).json({
    success: true,
    inWishlist: isInWishlist,
  });
});
