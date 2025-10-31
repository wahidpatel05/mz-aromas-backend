// backend/routes/productRoute.js

const express = require("express");
const {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductDetails,
  getProductBySlug,
  createProductReview,
  getProductReviews,
  deleteReview,
  getAdminProducts,
  getProductsByCategory,
  getFeaturedProducts,
  getRelatedProducts,
} = require("../controllers/productController");
const { isAuthenticatedUser, authorizeRoles } = require("../middleware/auth");

const router = express.Router();

// Public Routes
router.route("/products").get(getAllProducts);

router.route("/product/:id").get(getProductDetails);

router.route("/product/slug/:slug").get(getProductBySlug);

router.route("/product/:id/related").get(getRelatedProducts);

router.route("/products/category/:categoryId").get(getProductsByCategory);

router.route("/products/featured").get(getFeaturedProducts);

// Review Routes
router.route("/review").put(isAuthenticatedUser, createProductReview);

router
  .route("/reviews")
  .get(getProductReviews)
  .delete(isAuthenticatedUser, deleteReview);

// Admin Routes
router
  .route("/admin/products")
  .get(isAuthenticatedUser, authorizeRoles("admin"), getAdminProducts);

router
  .route("/admin/product/new")
  .post(isAuthenticatedUser, authorizeRoles("admin"), createProduct);

router
  .route("/admin/product/:id")
  .put(isAuthenticatedUser, authorizeRoles("admin"), updateProduct)
  .delete(isAuthenticatedUser, authorizeRoles("admin"), deleteProduct);

module.exports = router;
