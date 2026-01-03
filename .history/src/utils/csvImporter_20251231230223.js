const fs = require("fs");
const csv = require("csv-parser");
const Message = require("../models/Message");
const { calculateUrgency } = require("../services/urgency.service");

function importCSV(path) {
  fs.createReadStream(path)
    .pipe(csv())
    .on("data", async (row) => {
      await Message.create({
        userId: Number(row["User ID"]),
        body: row["Message Body"],
        timestamp: new Date(row["Timestamp (UTC)"]),
        urgencyScore: calculateUrgency(row["Message Body"])
      });
    })
    .on("end", () => {
      console.log("CSV import completed");
    });
}

module.exports = importCSV;
