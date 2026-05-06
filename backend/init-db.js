const fs = require("fs");
const path = require("path");

require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const pool = require("./db");

async function initDatabase() {
  const schemaPath = path.join(__dirname, "..", "database", "schema.sql");
  const schema = fs.readFileSync(schemaPath, "utf8");

  await pool.query(schema);
  console.log("Database schema initialized successfully");
}

initDatabase()
  .catch((error) => {
    console.error("Failed to initialize database schema:", error.message);
    process.exitCode = 1;
  })
  .finally(() => {
    pool.end();
  });
