const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
// Database name
const dbName = "dashboard";
let db;
// Connect to MongoDB
MongoClient.connect(uri, { useUnifiedTopology: true })
  .then((client) => {
    console.log("✅ Connected to MongoDB");
    db = client.db(dbName);
    app.locals.db = client.db(dbName);
  })
  .catch((err) => console.error("❌ MongoDB connection failed:", err));

app.get("/dashboard", async (req, res) => {
    console.log("==================@#$@^")
  try {
    const db = req.app.locals.db;
    const { type, year } = req.query;


   // Build MongoDB filter object dynamically
    const filter = {};

    if (type) {
      filter.type = type; // e.g. "Credit" or "Debit"
    }

    if (year) {
      // Assuming your document has a `date` field like "2025-01-05"
      // or a real Date object
      const start = new Date(`${year}-01-01`);
      const end = new Date(`${Number(year) + 1}-01-01`);
      filter.date = { $gte: start, $lt: end };
    }

    // Fetch data based on filter
    const data = await db.collection("data_collection").find(filter).toArray();

    res.json(data);
    
  } catch (error) {
    console.log(error);
    res.json(`error handling ${error}`);
  }
});

app.listen(8080, () => {
  console.log("Running....");
});
