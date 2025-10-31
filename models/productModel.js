// backend/models/productModel.js

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product name is required"],
    trim: true,
    maxlength: [100, "Product name cannot exceed 100 characters"],
  },
  description: {
    type: String,
    required: [true, "Product description is required"],
    maxlength: [2000, "Description cannot exceed 2000 characters"],
  },
  shortDescription: {
    type: String,
    maxlength: [200, "Short description cannot exceed 200 characters"],
  },
  price: {
    type: Number,
    required: [true, "Product price is required"],
    maxlength: [8, "Price cannot exceed 8 digits"],
  },
  discountPrice: {
    type: Number,
    maxlength: [8, "Discount price cannot exceed 8 digits"],
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: [true, "Product category is required"],
  },
  subcategory: {
    type: String,
    trim: true,
  },

  // Fragrance-specific fields
  fragrance: {
    type: String,
    enum: [
      "Floral",
      "Woody",
      "Fresh",
      "Oriental",
      "Citrus",
      "Spicy",
      "Herbal",
      "Sweet",
      "Musky",
      "Other",
    ],
    default: "Other",
  },
  intensity: {
    type: String,
    enum: ["Light", "Medium", "Strong"],
    default: "Medium",
  },

  // Product Variants (ml/fragrance options)
  variants: [
    {
      size: {
        type: String,
        required: true,
        trim: true,
      },
      price: {
        type: Number,
        required: true,
      },
      discountPrice: {
        type: Number,
      },
      stock: {
        type: Number,
        required: true,
        default: 0,
      },
      sku: {
        type: String,
        trim: true,
      },
    },
  ],

  // If no variants, use single stock
  stock: {
    type: Number,
    default: 0,
  },

  ingredients: [
    {
      type: String,
      trim: true,
    },
  ],

  // SEO Fields
  metaTitle: {
    type: String,
    trim: true,
    maxlength: [60, "Meta title cannot exceed 60 characters"],
  },
  metaDescription: {
    type: String,
    trim: true,
    maxlength: [160, "Meta description cannot exceed 160 characters"],
  },
  metaKeywords: [
    {
      type: String,
      trim: true,
    },
  ],
  slug: {
    type: String,
    unique: true,
    lowercase: true,
    trim: true,
  },

  images: [
    {
      public_id: {
        type: String,
        required: true,
      },
      url: {
        type: String,
        required: true,
      },
    },
  ],

  ratings: {
    type: Number,
    default: 0,
  },
  numOfReviews: {
    type: Number,
    default: 0,
  },
  reviews: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      name: {
        type: String,
        required: true,
      },
      rating: {
        type: Number,
        required: true,
      },
      comment: {
        type: String,
        required: true,
      },
      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],

  featured: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
    default: true,
  },

  // Additional fields
  howToUse: {
    type: String,
    maxlength: [1000, "How to use cannot exceed 1000 characters"],
  },
  benefits: [
    {
      type: String,
      trim: true,
    },
  ],

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Generate slug before saving
productSchema.pre("save", function (next) {
  if (this.isModified("name")) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  // Auto-generate meta fields if not provided
  if (!this.metaTitle) {
    this.metaTitle = this.name.substring(0, 60);
  }
  if (!this.metaDescription && this.shortDescription) {
    this.metaDescription = this.shortDescription.substring(0, 160);
  }

  next();
});

module.exports = mongoose.model("Product", productSchema);
