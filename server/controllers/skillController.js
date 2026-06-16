const Skill = require("../models/Skill");
const User = require("../models/User");

// Create a skill
const createSkill = async (req, res) => {
  try {
    console.log("Creating skill for user:", req.user._id);

    const skill = await Skill.create({
      ...req.body,
      user: req.user._id,
    });

    // Add to user's skills array
    if (skill.type === "offer") {
      await User.findByIdAndUpdate(req.user._id, {
        $push: { skillsOffered: skill._id },
      });
    } else {
      await User.findByIdAndUpdate(req.user._id, {
        $push: { skillsWanted: skill._id },
      });
    }

    res.status(201).json({ success: true, data: skill });
  } catch (error) {
    console.error("Create skill error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get all skills
const getSkills = async (req, res) => {
  try {
    const { type, category, search } = req.query;
    let query = { status: "active" };

    if (type) query.type = type;
    if (category) query.category = category;
    if (search) query.title = { $regex: search, $options: "i" };

    const skills = await Skill.find(query)
      .populate("user", "name email reputation")
      .sort({ createdAt: -1 });

    res.json({ success: true, data: skills });
  } catch (error) {
    console.error("Get skills error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get single skill
const getSkillById = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id).populate(
      "user",
      "name email reputation bio",
    );

    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }

    res.json({ success: true, data: skill });
  } catch (error) {
    console.error("Get skill error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get user's skills
const getUserSkills = async (req, res) => {
  try {
    const skills = await Skill.find({
      user: req.params.userId,
      status: "active",
    }).populate("user", "name reputation");

    res.json({ success: true, data: skills });
  } catch (error) {
    console.error("Get user skills error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Delete skill
const deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);

    if (!skill) {
      return res.status(404).json({ message: "Skill not found" });
    }

    if (skill.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await skill.deleteOne();
    res.json({ success: true, message: "Skill deleted" });
  } catch (error) {
    console.error("Delete skill error:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createSkill,
  getSkills,
  getSkillById,
  getUserSkills,
  deleteSkill,
};
