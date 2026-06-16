const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("../models/User");

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const existing = await User.findOne({ role: "admin" });
    if (existing) {
      console.log("Admin already exists:", existing.email);
      process.exit();
    }

    await User.create({
      name: "Super Admin",
      email: "admin@skillswap.com",
      password: "Admin123!",
      role: "admin",
    });

    console.log("Admin created!");
    console.log("Email: admin@skillswap.com");
    console.log("Password: Admin123!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createAdmin();
