const { Pool } = require("pg");

function getDatabaseUrl() {
  if (!process.env.DATABASE_URL) return null;

  const url = new URL(process.env.DATABASE_URL);
  if (url.searchParams.get("sslmode") === "require") {
    url.searchParams.set("uselibpqcompat", "true");
  }

  return url.toString();
}

const neonUrl = getDatabaseUrl();

const poolConfig = neonUrl
  ? {
      connectionString: neonUrl,
    }
  : {
      host: process.env.DB_HOST || "localhost",
      port: process.env.DB_PORT || 5432,
      database: process.env.DB_NAME || "policy_engine",
      user: process.env.DB_USER || "postgres",
      password: process.env.DB_PASSWORD || "postgres",
    };

const pool = new Pool(poolConfig);

pool.connect((err, client, release) => {
  if (release) release();

  if (err) {
    console.error("Database connection error:", err.message);
  } else {
    console.log(`Connected to ${neonUrl ? "Neon PostgreSQL" : "PostgreSQL"}`);
  }
});

module.exports = pool;
