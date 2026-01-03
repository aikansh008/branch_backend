const Message = require("../models/Message");
const {
  calculateUrgency,
  getPriority
} = require("../services/urgency.service");
const { checkSLA } = require("../services/sla.services");

/**
 * Create a new incoming customer message
 */
exports.createMessage = async (req, res) => {
  try {
    const { userId, body } = req.body;

    if (!userId || !body) {
      return res.status(400).json({
        error: "userId and body are required"
      });
    }

    // 🔹 Urgency & priority calculation (your logic)
    const urgencyScore = calculateUrgency(body);
    const priority = getPriority(urgencyScore);

    const message = await Message.create({
      userId,
      body,
      timestamp: new Date(),
      urgencyScore,
      priority
    });

    res.status(201).json({
      success: true,
      data: message
    });
  } catch (err) {
    console.error("CreateMessage error:", err);
    res.status(500).json({
      error: "Failed to create message"
    });
  }
};

/**
 * Get all messages (sorted by urgency + SLA)
 */
exports.getMessages = async (req, res) => {
  try {
    const messages = await Message.find().sort({
      urgencyScore: -1,
      createdAt: 1
    });

    // 🔹 SLA check (only update when required)
    const updatedMessages = await Promise.all(
      messages.map(async (msg) => {
        if (!msg.resolvedAt && !msg.slaBreached && checkSLA(msg)) {
          msg.slaBreached = true;
          await msg.save();
        }
        return msg;
      })
    );

    res.json({
      success: true,
      count: updatedMessages.length,
      data: updatedMessages
    });
  } catch (err) {
    console.error("GetMessages error:", err);
    res.status(500).json({
      error: "Failed to fetch messages"
    });
  }
};

/**
 * Search messages using text index
 */
exports.searchMessages = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({
        error: "Search query is required"
      });
    }

    const results = await Message.find({
      $text: { $search: q }
    }).sort({ urgencyScore: -1 });

    res.json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (err) {
    console.error("SearchMessages error:", err);
    res.status(500).json({
      error: "Search failed"
    });
  }
};

/**
 * Assign message to an agent (concurrency-safe)
 */
exports.assignMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const { agentName } = req.body;

    if (!agentName) {
      return res.status(400).json({
        error: "agentName is required"
      });
    }

    const message = await Message.findById(id);

    if (!message) {
      return res.status(404).json({
        error: "Message not found"
      });
    }

    if (message.assignedTo) {
      return res.status(409).json({
        error: "Message already assigned",
        assignedTo: message.assignedTo
      });
    }

    message.assignedTo = agentName;
    message.assignedAt = new Date();
    message.status = "in_progress";

    await message.save();

    res.json({
      success: true,
      data: message
    });
  } catch (err) {
    console.error("AssignMessage error:", err);
    res.status(500).json({
      error: "Failed to assign message"
    });
  }
};

/**
 * Resolve a message
 */
exports.resolveMessage = async (req, res) => {
  try {
    const { id } = req.params;

    const message = await Message.findById(id);

    if (!message) {
      return res.status(404).json({
        error: "Message not found"
      });
    }

    message.status = "resolved";
    message.resolvedAt = new Date();

    await message.save();

    res.json({
      success: true,
      data: message
    });
  } catch (err) {
    console.error("ResolveMessage error:", err);
    res.status(500).json({
      error: "Failed to resolve message"
    });
  }
};

/**
 * Get only urgent messages (high + critical)
 */
exports.getUrgentMessages = async (req, res) => {
  try {
    const messages = await Message.find({
      priority: { $in: ["high", "critical"] }
    }).sort({ urgencyScore: -1 });

    res.json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (err) {
    console.error("GetUrgentMessages error:", err);
    res.status(500).json({
      error: "Failed to fetch urgent messages"
    });
  }
};
