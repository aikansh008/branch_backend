const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  userId: Number,
  timestamp: Date,
  body: String,

  urgencyScore: {
    type: Number,
    default: 0
  },

  status: {
    type: String,
    enum: ["open", "in_progress", "resolved"],
    default: "open"
  }
}, { timestamps: true });

MessageSchema.index({ body: "text" });

module.exports = mongoose.model("Message", MessageSchema);
