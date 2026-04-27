const express = require("express");
const router  = express.Router();
const pool    = require("../db");

/*
========================================
DASHBOARD SUMMARY
Returns total counts for all entities
Used by Technologies.jsx stat cards
========================================
*/
router.get("/summary", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        (SELECT COUNT(*) FROM technologies)::int AS total_technologies,
        (SELECT COUNT(*) FROM kpis)::int          AS total_kpis,
        (SELECT COUNT(*) FROM policies)::int       AS total_policies,
        (SELECT COUNT(*) FROM thresholds)::int     AS total_thresholds
    `);

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Dashboard summary error:", error);
    res.status(500).json({ error: "Failed to fetch dashboard summary" });
  }
});

module.exports = router;
