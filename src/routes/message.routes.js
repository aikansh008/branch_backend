const router = require("express").Router();
const controller = require("../controllers/message.controller");

// Create a new incoming message
router.post("/", controller.createMessage);

// Get all messages (sorted by urgency + SLA)
router.get("/", controller.getMessages);

// Search messages (text index)
router.get("/search", controller.searchMessages);

// Get urgent messages (high + critical)
router.get("/urgent", controller.getUrgentMessages);

// Assign message to an agent (lock)
router.patch("/:id/assign", controller.assignMessage);

// Resolve a message
router.patch("/:id/resolve", controller.resolveMessage);

module.exports = router;
