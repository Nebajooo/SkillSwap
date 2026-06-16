const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, enum: ["offer", "request"], required: true },
    deliveryMethod: {
      type: String,
      enum: ["online", "in-person", "both"],
      default: "online",
    },
    status: { type: String, enum: ["active", "inactive"], default: "active" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Skill", skillSchema);
