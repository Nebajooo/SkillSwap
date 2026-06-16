const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("../models/User");
const Skill = require("../models/Skill");

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(
      process.env.MONGO_URI || "mongodb://localhost:27017/skillswap",
    );
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    await User.deleteMany();
    await Skill.deleteMany();
    console.log("🗑️  Cleared existing data");

    // Create regular users (let the model hash the passwords)
    const users = [
      {
        name: "John Doe",
        email: "john@example.com",
        password: "123456", // Plain password - model will hash
        role: "user",
        bio: "Full-stack developer passionate about teaching",
      },
      {
        name: "Jane Smith",
        email: "jane@example.com",
        password: "123456", // Plain password - model will hash
        role: "user",
        bio: "UI/UX designer with 5 years experience",
      },
      {
        name: "Mike Johnson",
        email: "mike@example.com",
        password: "123456", // Plain password - model will hash
        role: "user",
        bio: "Spanish teacher and language enthusiast",
      },
    ];

    const createdUsers = [];

    for (const userData of users) {
      const user = await User.create(userData);
      createdUsers.push(user);
      console.log(
        `✅ Created user: ${user.name} (${user.email}) with password: 123456`,
      );
    }

    // Create admin user
    const admin = await User.create({
      name: "Super Admin",
      email: "admin@skillswap.com",
      password: "Admin123!", // Plain password - model will hash
      role: "admin",
      bio: "Platform Administrator",
    });
    createdUsers.push(admin);
    console.log(
      `✅ Created admin: ${admin.name} (${admin.email}) with password: Admin123!`,
    );

    // Create skills for users
    const skills = [
      {
        user: createdUsers[0]._id,
        title: "React Development",
        category: "Programming",
        description:
          "I can teach React from basics to advanced including hooks, context, and Redux. I have 4 years of experience.",
        type: "offer",
        deliveryMethod: "online",
      },
      {
        user: createdUsers[0]._id,
        title: "Learn Python",
        category: "Programming",
        description:
          "Looking to learn Python for data science and automation. I have basic knowledge but want to advance.",
        type: "request",
        deliveryMethod: "online",
      },
      {
        user: createdUsers[1]._id,
        title: "UI/UX Design",
        category: "Design",
        description:
          "I can teach Figma, user research, prototyping, and design principles. Professional designer for 5 years.",
        type: "offer",
        deliveryMethod: "both",
      },
      {
        user: createdUsers[1]._id,
        title: "Learn React",
        category: "Programming",
        description:
          "Want to learn React to build better interactive designs for my clients.",
        type: "request",
        deliveryMethod: "online",
      },
      {
        user: createdUsers[2]._id,
        title: "Spanish Lessons",
        category: "Language",
        description:
          "Native Spanish speaker offering conversation practice from beginner to advanced levels.",
        type: "offer",
        deliveryMethod: "online",
      },
      {
        user: createdUsers[2]._id,
        title: "Learn Web Design",
        category: "Design",
        description:
          "Looking to learn basic web design to create my own teaching website.",
        type: "request",
        deliveryMethod: "online",
      },
    ];

    for (const skillData of skills) {
      const skill = await Skill.create(skillData);
      console.log(`✅ Created skill: ${skill.title} (${skill.type})`);

      // Add skill to user's skills array
      if (skill.type === "offer") {
        await User.findByIdAndUpdate(skill.user, {
          $push: { skillsOffered: skill._id },
        });
      } else {
        await User.findByIdAndUpdate(skill.user, {
          $push: { skillsWanted: skill._id },
        });
      }
    }

    console.log("\n═══════════════════════════════════════════════════════");
    console.log("✅ DATABASE SEEDED SUCCESSFULLY!");
    console.log("═══════════════════════════════════════════════════════");
    console.log("\n📋 TEST LOGIN CREDENTIALS:");
    console.log("\n🔵 REGULAR USERS (Role: user):");
    console.log("   📧 john@example.com");
    console.log("   🔑 123456");
    console.log("   ---");
    console.log("   📧 jane@example.com");
    console.log("   🔑 123456");
    console.log("   ---");
    console.log("   📧 mike@example.com");
    console.log("   🔑 123456");
    console.log("\n🔴 ADMIN USER (Role: admin):");
    console.log("   📧 admin@skillswap.com");
    console.log("   🔑 Admin123!");
    console.log("\n═══════════════════════════════════════════════════════\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    console.error(error.stack);
    process.exit(1);
  }
};

seedDatabase();
