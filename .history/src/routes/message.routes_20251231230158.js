const router = require("express").Router();
const controller = require("../controllers/message.controller");

router.post("/", controller.createMessage);
router.get("/", controller.getMessages);
router.get("/search", controller.searchMessages);

module.exports = router;
