const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const User = require("../models/User");
const Skill = require("../models/Skill");
const Swap = require("../models/Swap");

// Middleware to check if user is admin
const isAdmin = async (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Access denied. Admin only." });
  }
};

// Get all users (with pagination)
router.get("/users", protect, isAdmin, async (req, res) => {
  try {
    const users = await User.find({})
      .select("-password")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user by ID
router.get("/users/:id", protect, isAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-password")
      .populate("skillsOffered")
      .populate("skillsWanted");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update user (role, status, etc.)
router.put("/users/:id", protect, isAdmin, async (req, res) => {
  try {
    const { name, email, role, bio } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.name = name || user.name;
    user.email = email || user.email;
    user.role = role || user.role;
    user.bio = bio || user.bio;

    await user.save();

    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete user
router.delete("/users/:id", protect, isAdmin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Delete user's skills
    await Skill.deleteMany({ user: user._id });

    // Delete user's swaps
    await Swap.deleteMany({
      $or: [{ requester: user._id }, { receiver: user._id }],
    });

    await user.deleteOne();

    res.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all skills (with filters)
router.get("/skills", protect, isAdmin, async (req, res) => {
  try {
    const { type, status, category } = req.query;
    let query = {};

    if (type) query.type = type;
    if (status) query.status = status;
    if (category) query.category = category;

    const skills = await Skill.find(query)
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: skills.length,
      data: skills,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update skill status (active/inactive)
router.put("/skills/:id", protect, isAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const skill = await Skill.findById(req.params.id);

    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }

    skill.status = status;
    await skill.save();

    res.json({ success: true, data: skill });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete skill
router.delete("/skills/:id", protect, isAdmin, async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);

    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }

    await skill.deleteOne();

    res.json({ success: true, message: "Skill deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all swaps
router.get("/swaps", protect, isAdmin, async (req, res) => {
  try {
    const swaps = await Swap.find({})
      .populate("requester", "name email")
      .populate("receiver", "name email")
      .populate("requesterSkill", "title")
      .populate("receiverSkill", "title")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: swaps.length,
      data: swaps,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get platform statistics
router.get("/stats", protect, isAdmin, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalSkills = await Skill.countDocuments();
    const totalSwaps = await Swap.countDocuments();
    const completedSwaps = await Swap.countDocuments({ status: "completed" });
    const pendingSwaps = await Swap.countDocuments({ status: "pending" });
    const activeSkills = await Skill.countDocuments({ status: "active" });

    // Get recent users (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const newUsers = await User.countDocuments({
      createdAt: { $gte: sevenDaysAgo },
    });

    // Get skills by category
    const skillsByCategory = await Skill.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.json({
      success: true,
      data: {
        totalUsers,
        totalSkills,
        totalSwaps,
        completedSwaps,
        pendingSwaps,
        activeSkills,
        newUsers,
        skillsByCategory,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
