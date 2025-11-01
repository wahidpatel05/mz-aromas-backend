// backend/config/seedAdmin.js
// Run: npm run seed:admin

const mongoose = require("mongoose");
const User = require("../models/userModel");
require("dotenv").config({ path: "./config/config.env" });

const adminUser = {
  name: "Admin User",
  email: "admin@aromastore.com",
  password: "admin123456", // Will be hashed automatically by model
  avatar: {
    public_id: "admin_avatar",
    url: "https://res.cloudinary.com/demo/image/upload/v1/sample.jpg",
  },
  role: "admin",
};

const seedAdmin = async () => {
  try {
    console.log("🔄 Connecting to MongoDB...");

    await mongoose.connect(process.env.DB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ Connected to MongoDB");

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminUser.email });

    if (existingAdmin) {
      console.log("⚠️  Admin user already exists!");
      console.log(`   Email: ${existingAdmin.email}`);
      console.log(`   Role: ${existingAdmin.role}`);
      console.log("\n💡 Use these credentials to login:");
      console.log(`   Email: admin@aromastore.com`);
      console.log(`   Password: admin123456`);
      process.exit(0);
    }

    console.log("📝 Creating admin user...");

    const admin = await User.create(adminUser);

    console.log("✅ Admin user created successfully!");
    console.log("\n👨‍💼 Admin Credentials:");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(`📧 Email: ${admin.email}`);
    console.log(`🔑 Password: admin123456`);
    console.log(`👤 Role: ${admin.role}`);
    console.log(`🆔 User ID: ${admin._id}`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("\n🚀 You can now login with these credentials!");
    console.log(`   Login URL: http://localhost:4000/api/v1/login\n`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding admin:", error.message);
    process.exit(1);
  }
};

seedAdmin();
