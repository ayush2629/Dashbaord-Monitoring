const express = require("express");
const router  = express.Router();
const pool    = require("../db");

/*
========================================
GET ALL POLICIES
========================================
*/
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM policies ORDER BY id ASC"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Fetch policies error:", error);
    res.status(500).json({ error: "Failed to fetch policies" });
  }
});

/*
========================================
GET POLICIES BY TECHNOLOGY
Used by Technologies.jsx expand panel
========================================
*/
router.get("/technology/:techId", async (req, res) => {
  try {
    const { techId } = req.params;

    const result = await pool.query(
      "SELECT * FROM policies WHERE technology_id = $1 ORDER BY id ASC",
      [techId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Fetch policies by technology error:", error);
    res.status(500).json({ error: "Failed to fetch policies by technology" });
  }
});

/*
========================================
CREATE POLICY
========================================
*/
router.post("/", async (req, res) => {
  try {
    const { name, technology_id } = req.body;

    if (!name || !technology_id) {
      return res.status(400).json({
        error: "Policy name and technology_id are required",
      });
    }

    const result = await pool.query(
      "INSERT INTO policies (name, technology_id) VALUES ($1, $2) RETURNING *",
      [name, technology_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Insert policy error:", error);
    res.status(500).json({ error: "Failed to create policy" });
  }
});

/*
========================================
UPDATE POLICY
========================================
*/
router.put("/:id", async (req, res) => {
  try {
    const { id }   = req.params;
    const { name } = req.body;

    const result = await pool.query(
      "UPDATE policies SET name = $1 WHERE id = $2 RETURNING *",
      [name, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Policy not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Update policy error:", error);
    res.status(500).json({ error: "Failed to update policy" });
  }
});

/*
========================================
DELETE POLICY
========================================
*/
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM policies WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Policy not found" });
    }

    res.json({ message: "Policy deleted successfully" });
  } catch (error) {
    console.error("Delete policy error:", error);
    res.status(500).json({ error: "Failed to delete policy" });
  }
});

module.exports = router;
