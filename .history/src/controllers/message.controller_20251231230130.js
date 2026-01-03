const Message = require("../models/Message");
const { calculateUrgency } = require("../services/urgency.service");

exports.createMessage = async (req, res) => {
  const { userId, body } = req.body;

  const urgencyScore = calculateUrgency(body);

  const message = await Message.create({
    userId,
    body,
    timestamp: new Date(),
    urgencyScore
  });

  res.status(201).json(message);
};

exports.getMessages = async (req, res) => {
  const messages = await Message.find()
    .sort({ urgencyScore: -1, createdAt: -1 });

  res.json(messages);
};

exports.searchMessages = async (req, res) => {
  const { q } = req.query;

  const results = await Message.find({
    $text: { $search: q }
  });

  res.json(results);
};
