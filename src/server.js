require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");
const importCSV = require("./utils/csvImporter");

(async () => {
  try {
    await connectDB();                 // ✅ wait for DB
    console.log("MongoDB connected");

    importCSV();                       // ✅ import AFTER DB is ready

    app.listen(process.env.PORT, () => {
      console.log(`Server running on ${process.env.PORT}`);
    });
  } catch (err) {
    console.error("Startup error:", err);
    process.exit(1);
  }
})();
