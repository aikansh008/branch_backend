const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema(
  {
    userId: { type: Number, required: true },
    timestamp: { type: Date, required: true },
    body: { type: String, required: true },

    urgencyScore: { type: Number, default: 0 },

    priority: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      default: "low"
    },

    status: {
      type: String,
      enum: ["open", "in_progress", "resolved"],
      default: "open"
    },

    assignedTo: { type: String, default: null },
    assignedAt: { type: Date, default: null },

    // 🔥 Extra functionality
    escalated: { type: Boolean, default: false },
    repeatUser: { type: Boolean, default: false },

    slaBreached: { type: Boolean, default: false },
    resolvedAt: { type: Date, default: null }
  },
  { timestamps: true }
);

// 🔥 Auto-escalation & repeat-user detection
MessageSchema.pre("save", async function (next) {
  // Auto-escalate critical priority
  if (this.priority === "critical") {
    this.escalated = true;
  }

  // Detect repeat user
  if (this.isNew) {
    const count = await mongoose.model("Message").countDocuments({
      userId: this.userId
    });

    if (count >= 3) {
      this.repeatUser = true;
    }
  }

  next();
});

// Text search
MessageSchema.index({ body: "text" });

module.exports = mongoose.model("Message", MessageSchema);
