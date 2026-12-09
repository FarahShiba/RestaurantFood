const mongoose = require("mongoose");

async function connection(connectionString) {
  try {
    await mongoose.connect(connectionString, { dbName: "restaurants" });
  } catch {
    console.error("Could not connect to the restaurants database");
    process.exit(1);
  }
}

module.exports = { connection };
