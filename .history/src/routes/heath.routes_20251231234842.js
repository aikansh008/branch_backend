const router = require("express").Router();
const mongoose = require("mongoose");

router.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date()
  });
});

router.get("/ready", (req, res) => {
  const dbState = mongoose.connection.readyState;
  res.json({
    ready: dbState === 1,
    dbState
  });
});

module.exports = router;
