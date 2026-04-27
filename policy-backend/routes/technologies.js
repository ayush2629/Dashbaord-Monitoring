const express = require("express");
const router  = express.Router();
const pool    = require("../db");

/*
========================================
GET ALL TECHNOLOGIES WITH KPI + POLICY COUNT
========================================
*/
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        t.id,
        t.name,
        t.type,
        COUNT(DISTINCT k.id)::int AS kpi_count,
        COUNT(DISTINCT p.id)::int AS policy_count
      FROM technologies t
      LEFT JOIN kpis      k ON k.technology_id = t.id
      LEFT JOIN policies  p ON p.technology_id = t.id
      GROUP BY t.id, t.name, t.type
      ORDER BY t.id ASC
    `);

    res.json(result.rows);
  } catch (error) {
    console.error("Fetch technologies error:", error);
    res.status(500).json({ error: "Failed to fetch technologies" });
  }
});

/*
========================================
CREATE TECHNOLOGY
========================================
*/
router.post("/", async (req, res) => {
  try {
    const { name, type } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Technology name is required" });
    }

    const result = await pool.query(
      "INSERT INTO technologies (name, type) VALUES ($1, $2) RETURNING *",
      [name, type || "Server"]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Insert technology error:", error);
    res.status(500).json({ error: "Failed to create technology" });
  }
});

/*
========================================
UPDATE TECHNOLOGY
========================================
*/
router.put("/:id", async (req, res) => {
  try {
    const { id }        = req.params;
    const { name, type } = req.body;

    const result = await pool.query(
      "UPDATE technologies SET name = $1, type = $2 WHERE id = $3 RETURNING *",
      [name, type, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Technology not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Update technology error:", error);
    res.status(500).json({ error: "Failed to update technology" });
  }
});

/*
========================================
DELETE TECHNOLOGY
========================================
*/
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM technologies WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Technology not found" });
    }

    res.json({ message: "Technology deleted successfully" });
  } catch (error) {
    console.error("Delete technology error:", error);
    res.status(500).json({ error: "Failed to delete technology" });
  }
});

module.exports = router;
