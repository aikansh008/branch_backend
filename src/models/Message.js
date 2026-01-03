const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema(
  {
    // Customer info
    userId: {
      type: Number,
      required: true
    },

    // Original message time (from CSV or API)
    timestamp: {
      type: Date,
      required: true
    },

    // Message content
    body: {
      type: String,
      required: true
    },

    // Urgency detection score
    urgencyScore: {
      type: Number,
      default: 0
    },

    // Human-friendly priority bucket
    priority: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      default: "low"
    },

    // Message lifecycle
    status: {
      type: String,
      enum: ["open", "in_progress", "resolved"],
      default: "open"
    },

    // Agent assignment (concurrency safety)
    assignedTo: {
      type: String,
      default: null
    },

    assignedAt: {
      type: Date,
      default: null
    },

    // SLA tracking
    slaBreached: {
      type: Boolean,
      default: false
    },

    // When the message was resolved
    resolvedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true // adds createdAt & updatedAt
  }
);

// 🔍 Enable full-text search on message body
MessageSchema.index({ body: "text" });

module.exports = mongoose.model("Message", MessageSchema);
