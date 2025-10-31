// controllers/categoryController.js

const Category = require("../models/categoryModel");
const ErrorHandler = require("../utils/errorhandler");
const catchAsyncErrors = require("../middleware/catchAsyncErrors");
const cloudinary = require("cloudinary");

// Create Category - Admin
exports.createCategory = catchAsyncErrors(async (req, res, next) => {
  let imageData = {};

  if (req.body.image) {
    const result = await cloudinary.v2.uploader.upload(req.body.image, {
      folder: "categories",
      width: 300,
      crop: "scale",
    });

    imageData = {
      public_id: result.public_id,
      url: result.secure_url,
    };
  }

  const category = await Category.create({
    ...req.body,
    image: imageData,
  });

  res.status(201).json({
    success: true,
    category,
  });
});

// Get All Categories
exports.getAllCategories = catchAsyncErrors(async (req, res, next) => {
  const categories = await Category.find({ isActive: true }).sort({
    order: 1,
    name: 1,
  });

  res.status(200).json({
    success: true,
    count: categories.length,
    categories,
  });
});

// Get All Categories - Admin (including inactive)
exports.getAllCategoriesAdmin = catchAsyncErrors(async (req, res, next) => {
  const categories = await Category.find().sort({ order: 1, name: 1 });

  res.status(200).json({
    success: true,
    count: categories.length,
    categories,
  });
});

// Get Single Category
exports.getCategory = catchAsyncErrors(async (req, res, next) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return next(new ErrorHandler("Category not found", 404));
  }

  res.status(200).json({
    success: true,
    category,
  });
});

// Update Category - Admin
exports.updateCategory = catchAsyncErrors(async (req, res, next) => {
  let category = await Category.findById(req.params.id);

  if (!category) {
    return next(new ErrorHandler("Category not found", 404));
  }

  // Update image if provided
  if (req.body.image && req.body.image !== category.image?.url) {
    // Delete old image
    if (category.image?.public_id) {
      await cloudinary.v2.uploader.destroy(category.image.public_id);
    }

    // Upload new image
    const result = await cloudinary.v2.uploader.upload(req.body.image, {
      folder: "categories",
      width: 300,
      crop: "scale",
    });

    req.body.image = {
      public_id: result.public_id,
      url: result.secure_url,
    };
  }

  category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
    useFindAndModify: false,
  });

  res.status(200).json({
    success: true,
    category,
  });
});

// Delete Category - Admin
exports.deleteCategory = catchAsyncErrors(async (req, res, next) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return next(new ErrorHandler("Category not found", 404));
  }

  // Delete image from cloudinary
  if (category.image?.public_id) {
    await cloudinary.v2.uploader.destroy(category.image.public_id);
  }

  await category.deleteOne();

  res.status(200).json({
    success: true,
    message: "Category deleted successfully",
  });
});

// Add Subcategory - Admin
exports.addSubcategory = catchAsyncErrors(async (req, res, next) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return next(new ErrorHandler("Category not found", 404));
  }

  const { subcategory } = req.body;

  if (!subcategory) {
    return next(new ErrorHandler("Subcategory name is required", 400));
  }

  if (category.subcategories.includes(subcategory)) {
    return next(new ErrorHandler("Subcategory already exists", 400));
  }

  category.subcategories.push(subcategory);
  await category.save();

  res.status(200).json({
    success: true,
    category,
  });
});

// Remove Subcategory - Admin
exports.removeSubcategory = catchAsyncErrors(async (req, res, next) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return next(new ErrorHandler("Category not found", 404));
  }

  const { subcategory } = req.body;

  category.subcategories = category.subcategories.filter(
    (sub) => sub !== subcategory
  );
  await category.save();

  res.status(200).json({
    success: true,
    category,
  });
});
