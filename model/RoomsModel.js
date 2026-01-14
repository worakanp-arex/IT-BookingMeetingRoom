const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    roomName: { type: String, required: true, unique: true },
    location: { type: String },
    capacity: { type: Number, default: 0 },
    equipment: [{ type: String }],
    policyId: { type: mongoose.Schema.Types.ObjectId, ref: "Policy" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Room", roomSchema);
