// This file creates ONE shared connection to Postgres that every route reuses.
const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on("error", (err) => {
  console.error("Unexpected Postgres error:", err);
});

module.exports = pool;
