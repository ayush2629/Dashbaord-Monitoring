const express = require("express");
const router  = express.Router();
const pool    = require("../db");

/*
========================================
GET ALL KPIs (with technology name)
========================================
*/
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        k.id,
        k.name,
        k.technology_id,
        t.name AS technology_name
      FROM kpis k
      JOIN technologies t ON k.technology_id = t.id
      ORDER BY k.id ASC
    `);

    res.json(result.rows);
  } catch (error) {
    console.error("Fetch KPIs error:", error);
    res.status(500).json({ error: "Failed to fetch KPIs" });
  }
});

/*
========================================
GET KPIs BY TECHNOLOGY
Used by Technologies.jsx expand panel
and Thresholds.jsx KPI filter dropdown
========================================
*/
router.get("/technology/:techId", async (req, res) => {
  try {
    const { techId } = req.params;

    const result = await pool.query(
      "SELECT * FROM kpis WHERE technology_id = $1 ORDER BY id ASC",
      [techId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Fetch KPIs by technology error:", error);
    res.status(500).json({ error: "Failed to fetch KPIs by technology" });
  }
});

/*
========================================
CREATE KPI
========================================
*/
router.post("/", async (req, res) => {
  try {
    const { name, technology_id } = req.body;

    if (!name || !technology_id) {
      return res.status(400).json({
        error: "KPI name and technology_id are required",
      });
    }

    const result = await pool.query(
      "INSERT INTO kpis (name, technology_id) VALUES ($1, $2) RETURNING *",
      [name, technology_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Insert KPI error:", error);
    res.status(500).json({ error: "Failed to add KPI" });
  }
});

/*
========================================
UPDATE KPI
========================================
*/
router.put("/:id", async (req, res) => {
  try {
    const { id }   = req.params;
    const { name } = req.body;

    const result = await pool.query(
      "UPDATE kpis SET name = $1 WHERE id = $2 RETURNING *",
      [name, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "KPI not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Update KPI error:", error);
    res.status(500).json({ error: "Failed to update KPI" });
  }
});

/*
========================================
DELETE KPI
========================================
*/
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM kpis WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "KPI not found" });
    }

    res.json({ message: "KPI deleted successfully" });
  } catch (error) {
    console.error("Delete KPI error:", error);
    res.status(500).json({ error: "Failed to delete KPI" });
  }
});

module.exports = router;
