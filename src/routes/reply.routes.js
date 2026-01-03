const router = require("express").Router();
const controller = require("../controllers/reply.controller");

router.post("/", controller.replyToMessage);

module.exports = router;
