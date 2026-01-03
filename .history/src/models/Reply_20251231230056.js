const mongoose = require("mongoose");

const ReplySchema = new mongoose.Schema({
  messageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Message"
  },
  agentName: String,
  replyText: String
}, { timestamps: true });

module.exports = mongoose.model("Reply", ReplySchema);
