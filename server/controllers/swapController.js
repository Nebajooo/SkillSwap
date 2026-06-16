const Swap = require("../models/Swap");
const Skill = require("../models/Skill");

// Create a swap proposal
const createSwap = async (req, res) => {
  try {
    const { requesterSkill, receiverSkill, receiverId, message } = req.body;

    console.log("Creating swap:", {
      requesterSkill,
      receiverSkill,
      receiverId,
    });

    // Validate required fields
    if (!requesterSkill || !receiverSkill || !receiverId) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }

    // Check if skills exist
    const requesterSkillDoc = await Skill.findById(requesterSkill);
    const receiverSkillDoc = await Skill.findById(receiverSkill);

    if (!requesterSkillDoc) {
      return res.status(404).json({ message: "Your skill not found" });
    }

    if (!receiverSkillDoc) {
      return res.status(404).json({ message: "Target skill not found" });
    }

    // Create swap
    const swap = await Swap.create({
      requester: req.user._id,
      receiver: receiverId,
      requesterSkill: requesterSkill,
      receiverSkill: receiverSkill,
      messages: message ? [{ sender: req.user._id, text: message }] : [],
    });

    const populatedSwap = await Swap.findById(swap._id)
      .populate("requester", "name email")
      .populate("receiver", "name email")
      .populate("requesterSkill", "title category")
      .populate("receiverSkill", "title category");

    res.status(201).json({ success: true, data: populatedSwap });
  } catch (error) {
    console.error("Swap creation error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get user's swaps
const getUserSwaps = async (req, res) => {
  try {
    const swaps = await Swap.find({
      $or: [{ requester: req.user._id }, { receiver: req.user._id }],
    })
      .populate("requester", "name")
      .populate("receiver", "name")
      .populate("requesterSkill", "title")
      .populate("receiverSkill", "title")
      .populate("messages.sender", "name")
      .sort({ createdAt: -1 });

    console.log(`Found ${swaps.length} swaps for user ${req.user._id}`);
    res.json({ success: true, data: swaps });
  } catch (error) {
    console.error("Get swaps error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Update swap status
const updateSwapStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const swap = await Swap.findById(req.params.id);

    if (!swap) {
      return res.status(404).json({ message: "Swap not found" });
    }

    swap.status = status;
    if (status === "completed") {
      swap.completedAt = Date.now();
    }

    await swap.save();

    res.json({ success: true, data: swap });
  } catch (error) {
    console.error("Update swap error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Add message to swap
const addMessage = async (req, res) => {
  try {
    const swap = await Swap.findById(req.params.id);

    if (!swap) {
      return res.status(404).json({ message: "Swap not found" });
    }

    swap.messages.push({
      sender: req.user._id,
      text: req.body.text,
      createdAt: new Date(),
    });

    await swap.save();

    const updatedSwap = await Swap.findById(swap._id).populate(
      "messages.sender",
      "name",
    );

    res.json({ success: true, data: updatedSwap });
  } catch (error) {
    console.error("Add message error:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createSwap,
  getUserSwaps,
  updateSwapStatus,
  addMessage,
};
