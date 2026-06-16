const express = require("express");
const router = express.Router();
const {
  createSkill,
  getSkills,
  getSkillById,
  getUserSkills,
  deleteSkill,
} = require("../controllers/skillController");
const { protect } = require("../middleware/authMiddleware");

router.route("/").get(getSkills).post(protect, createSkill);

router.get("/user/:userId", getUserSkills);

router.route("/:id").get(getSkillById).delete(protect, deleteSkill);

module.exports = router;
