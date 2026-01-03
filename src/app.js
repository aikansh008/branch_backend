const express = require("express");
const cors = require("cors");

const messageRoutes = require("./routes/message.routes");
const replyRoutes = require("./routes/reply.routes");
const healthRoutes = require("./routes/heath.routes");
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/messages", messageRoutes);
app.use("/api/replies", replyRoutes);
app.use("/", healthRoutes);

module.exports = app;
