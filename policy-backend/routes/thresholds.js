const express = require("express");
const router  = express.Router();
const pool    = require("../db");

/*
========================================
GET THRESHOLDS BY KPI ID
Used by KPIs.jsx — expand panel shows
thresholds configured for a specific KPI
========================================
*/
router.get("/kpi/:kpiId", async (req, res) => {
  try {
    const { kpiId } = req.params;

    const result = await pool.query(
      `SELECT t.*,
              o.name AS operator
       FROM thresholds t
       JOIN operators o ON t.operator_id = o.id
       WHERE t.kpi_id = $1
       ORDER BY t.id ASC`,
      [kpiId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Fetch thresholds by KPI error:", error);
    res.status(500).json({ error: "Failed to fetch thresholds by KPI" });
  }
});

/*
========================================
GET ALL THRESHOLDS
========================================
*/
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT t.*,
              p.name AS policy_name,
              tech.name AS technology_name,
              k.name AS kpi_name,
              o.name AS operator_name
       FROM thresholds t
       JOIN policies p      ON t.policy_id   = p.id
       JOIN technologies tech ON p.technology_id = tech.id
       JOIN kpis k          ON t.kpi_id      = k.id
       JOIN operators o     ON t.operator_id = o.id
       ORDER BY t.id ASC`
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Fetch thresholds error:", error);
    res.status(500).json({ error: "Failed to fetch thresholds" });
  }
});

/*
========================================
CREATE THRESHOLD
========================================
*/
router.post("/", async (req, res) => {
  try {
    const {
      policy_id,
      kpi_id,
      operator_id,
      normal_value,
      warning_value,
      critical_value,
    } = req.body;

    if (!policy_id || !kpi_id || !operator_id) {
      return res.status(400).json({
        error: "policy_id, kpi_id and operator_id are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO thresholds
         (policy_id, kpi_id, operator_id, normal_value, warning_value, critical_value)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [policy_id, kpi_id, operator_id, normal_value, warning_value, critical_value]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Insert threshold error:", error);
    res.status(500).json({ error: "Failed to create threshold" });
  }
});

/*
========================================
UPDATE THRESHOLD
========================================
*/
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { normal_value, warning_value, critical_value } = req.body;

    const result = await pool.query(
      `UPDATE thresholds
       SET normal_value   = $1,
           warning_value  = $2,
           critical_value = $3
       WHERE id = $4
       RETURNING *`,
      [normal_value, warning_value, critical_value, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Threshold not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Update threshold error:", error);
    res.status(500).json({ error: "Failed to update threshold" });
  }
});

/*
========================================
DELETE THRESHOLD
========================================
*/
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM thresholds WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Threshold not found" });
    }

    res.json({ message: "Threshold deleted successfully" });
  } catch (error) {
    console.error("Delete threshold error:", error);
    res.status(500).json({ error: "Failed to delete threshold" });
  }
});

module.exports = router;
