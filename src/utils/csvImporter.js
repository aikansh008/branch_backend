const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");
const Message = require("../models/Message");
const { calculateUrgency } = require("../services/urgency.service");

// ✅ ABSOLUTE, SAFE PATH
const filePath = path.join(__dirname, "../../data/messages.csv");

function importCSV() {
  console.log("CSV path:", filePath);

  fs.createReadStream(filePath)
    .pipe(csv())
    .on("data", async (row) => {
      console.log("ROW:", row);

      await Message.create({
        userId: Number(row["User ID"]),
        body: row["Message Body"],
        timestamp: new Date(row["Timestamp (UTC)"]),
        urgencyScore: calculateUrgency(row["Message Body"]),
      });
    })
    .on("end", () => {
      console.log("CSV import completed");
    })
    .on("error", (err) => {
      console.error("CSV read error:", err);
    });
}

module.exports = importCSV;
