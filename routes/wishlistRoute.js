// backend/routes/wishlistRoute.js

const express = require("express");
const {
  addToWishlist,
  removeFromWishlist,
  getMyWishlist,
  clearWishlist,
  checkWishlist,
} = require("../controllers/wishlistController");
const { isAuthenticatedUser } = require("../middleware/auth");

const router = express.Router();

router
  .route("/wishlist")
  .get(isAuthenticatedUser, getMyWishlist)
  .post(isAuthenticatedUser, addToWishlist)
  .delete(isAuthenticatedUser, clearWishlist);

router
  .route("/wishlist/:productId")
  .delete(isAuthenticatedUser, removeFromWishlist);

router
  .route("/wishlist/check/:productId")
  .get(isAuthenticatedUser, checkWishlist);

module.exports = router;
