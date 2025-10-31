// backend/routes/categoryRoute.js

const express = require("express");
const {
  createCategory,
  getAllCategories,
  getAllCategoriesAdmin,
  getCategory,
  updateCategory,
  deleteCategory,
  addSubcategory,
  removeSubcategory,
} = require("../controllers/categoryController");
const { isAuthenticatedUser, authorizeRoles } = require("../middleware/auth");

const router = express.Router();

// Public routes
router.route("/categories").get(getAllCategories);
router.route("/category/:id").get(getCategory);

// Admin routes
router
  .route("/admin/category/new")
  .post(isAuthenticatedUser, authorizeRoles("admin"), createCategory);

router
  .route("/admin/categories")
  .get(isAuthenticatedUser, authorizeRoles("admin"), getAllCategoriesAdmin);

router
  .route("/admin/category/:id")
  .put(isAuthenticatedUser, authorizeRoles("admin"), updateCategory)
  .delete(isAuthenticatedUser, authorizeRoles("admin"), deleteCategory);

router
  .route("/admin/category/:id/subcategory")
  .post(isAuthenticatedUser, authorizeRoles("admin"), addSubcategory)
  .delete(isAuthenticatedUser, authorizeRoles("admin"), removeSubcategory);

module.exports = router;
