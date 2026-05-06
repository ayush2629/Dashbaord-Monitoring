const express = require("express");
const router  = express.Router();
const pool    = require("../db");

/*
========================================
GET ALL OPERATORS
========================================
*/
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM operators ORDER BY id ASC"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Fetch operators error:", error);
    res.status(500).json({ error: "Failed to fetch operators" });
  }
});

/*
========================================
CREATE OPERATOR
========================================
*/
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Operator name is required" });
    }

    const result = await pool.query(
      "INSERT INTO operators (name) VALUES ($1) RETURNING *",
      [name]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Insert operator error:", error);
    res.status(500).json({ error: "Failed to create operator" });
  }
});

/*
========================================
DELETE OPERATOR
========================================
*/
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM operators WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Operator not found" });
    }

    res.json({ message: "Operator deleted successfully" });
  } catch (error) {
    console.error("Delete operator error:", error);
    res.status(500).json({ error: "Failed to delete operator" });
  }
});

module.exports = router;
