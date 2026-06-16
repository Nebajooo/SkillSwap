const express = require("express");
const router = express.Router();
const {
  createSwap,
  getUserSwaps,
  updateSwapStatus,
  addMessage,
} = require("../controllers/swapController");
const { protect } = require("../middleware/authMiddleware");

router.route("/").post(protect, createSwap).get(protect, getUserSwaps);

router.put("/:id/status", protect, updateSwapStatus);
router.post("/:id/messages", protect, addMessage);

module.exports = router;
