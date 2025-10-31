// backend/config/seedCategories.js
// Run: npm run seed

const mongoose = require("mongoose");
const Category = require("../models/categoryModel");
require("dotenv").config({ path: "./config/config.env" });

const categories = [
  {
    name: "Attar",
    description:
      "Natural perfume oils extracted from flowers, herbs and spices. Traditional Indian fragrance concentrated oils.",
    subcategories: [
      "Floral Attar",
      "Woody Attar",
      "Musky Attar",
      "Oriental Attar",
      "Premium Collection",
      "Arabic Attar",
      "Herbal Attar",
    ],
    order: 1,
    isActive: true,
  },
  {
    name: "Agarbatti",
    description:
      "Premium quality incense sticks for spiritual, meditation and aromatic purposes.",
    subcategories: [
      "Premium Incense",
      "Daily Use",
      "Temple Special",
      "Dhoop Sticks",
      "Flora Collection",
      "Sandalwood",
      "Rose",
      "Mogra",
    ],
    order: 2,
    isActive: true,
  },
  {
    name: "Soap",
    description:
      "Handcrafted natural soaps with premium fragrances and nourishing ingredients.",
    subcategories: [
      "Handmade Soap",
      "Herbal Soap",
      "Luxury Soap",
      "Ayurvedic Soap",
      "Glycerin Soap",
      "Organic Soap",
      "Bathing Bar",
    ],
    order: 3,
    isActive: true,
  },
  {
    name: "Essential Oils",
    description:
      "Pure and therapeutic grade essential oils for aromatherapy and wellness.",
    subcategories: [
      "Pure Essential Oils",
      "Blended Oils",
      "Aromatherapy Oils",
      "Carrier Oils",
      "Massage Oils",
      "Diffuser Oils",
    ],
    order: 4,
    isActive: true,
  },
  {
    name: "Dhoop",
    description:
      "Traditional incense products in various forms for meditation and worship.",
    subcategories: [
      "Dhoop Cone",
      "Dhoop Stick",
      "Dhoop Powder",
      "Temple Dhoop",
      "Sambrani Dhoop",
      "Guggal Dhoop",
    ],
    order: 5,
    isActive: true,
  },
  {
    name: "Scented Candles",
    description:
      "Aromatic candles to create perfect ambiance and relaxing atmosphere.",
    subcategories: [
      "Aromatic Candles",
      "Decorative Candles",
      "Tea Light Candles",
      "Pillar Candles",
      "Jar Candles",
      "Floating Candles",
    ],
    order: 6,
    isActive: true,
  },
  {
    name: "Room Fresheners",
    description: "Instant freshness for your living spaces, offices and cars.",
    subcategories: [
      "Room Spray",
      "Gel Freshener",
      "Electric Diffuser",
      "Car Freshener",
      "Reed Diffuser",
      "Potpourri",
    ],
    order: 7,
    isActive: true,
  },
  {
    name: "Gift Sets",
    description:
      "Beautifully curated gift sets for special occasions and festivals.",
    subcategories: [
      "Festival Special",
      "Corporate Gifts",
      "Premium Gift Box",
      "Wedding Collection",
      "Birthday Special",
      "Return Gifts",
    ],
    order: 8,
    isActive: true,
  },
  {
    name: "Raw Materials",
    description:
      "Pure ingredients and raw materials for making your own aromatic products.",
    subcategories: [
      "Natural Resins",
      "Herbs & Spices",
      "Base Oils",
      "Fragrance Compounds",
      "Wax & Wicks",
      "Packaging Materials",
    ],
    order: 9,
    isActive: true,
  },
  {
    name: "Aroma Chemicals",
    description:
      "Synthetic and natural aroma compounds for perfumery and product manufacturing.",
    subcategories: [
      "Synthetic Fragrances",
      "Natural Extracts",
      "Perfumery Compounds",
      "Blending Materials",
      "Fixatives",
      "Solvents",
    ],
    order: 10,
    isActive: true,
  },
];

const seedCategories = async () => {
  try {
    console.log("🔄 Connecting to MongoDB...");

    if (!process.env.DB_URI) {
      console.error("❌ DB_URI not found!");
      process.exit(1);
    }

    await mongoose.connect(process.env.DB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ Connected to MongoDB");

    // DROP OLD INDEXES - FIX!
    console.log("🔧 Dropping old indexes...");
    try {
      await Category.collection.dropIndexes();
      console.log("✅ Old indexes dropped");
    } catch (err) {
      console.log("⚠️  No indexes to drop");
    }

    console.log("🗑️  Deleting existing categories...");
    await Category.deleteMany();
    console.log("✅ Existing categories deleted");

    console.log("📝 Inserting new categories...");
    const insertedCategories = await Category.insertMany(categories);
    console.log(`✅ ${insertedCategories.length} categories inserted!`);

    console.log("\n📋 Categories List:");
    insertedCategories.forEach((cat, index) => {
      console.log(
        `${index + 1}. ${cat.name} (${cat.subcategories.length} subcategories)`
      );
    });

    console.log("\n🎉 Database seeding completed!\n");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding categories:", error.message);
    process.exit(1);
  }
};

seedCategories();
