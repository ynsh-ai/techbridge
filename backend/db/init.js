// Run this once with: npm run db:init
// It reads schema.sql and creates all the tables in your database.
const fs = require("fs");
const path = require("path");
const pool = require("./pool");

async function init() {
  try {
    const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
    await pool.query(schema);
    console.log("✅ Database tables created successfully.");
  } catch (err) {
    console.error("❌ Failed to initialize database:", err.message);
  } finally {
    await pool.end();
  }
}

init();
