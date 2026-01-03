require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");
const importCSV = require("./utils/csvImporter");

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.PORT}`);
  importCSV("data/messages.csv");
});
