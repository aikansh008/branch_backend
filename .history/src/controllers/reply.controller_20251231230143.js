const Reply = require("../models/Reply");
const Message = require("../models/Message");

exports.replyToMessage = async (req, res) => {
  const { messageId, agentName, replyText } = req.body;

  await Message.findByIdAndUpdate(messageId, {
    status: "in_progress"
  });

  const reply = await Reply.create({
    messageId,
    agentName,
    replyText
  });

  res.status(201).json(reply);
};
