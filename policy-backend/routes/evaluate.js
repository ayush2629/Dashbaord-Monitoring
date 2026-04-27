const express = require("express");
const router  = express.Router();
const pool    = require("../db");

/*
========================================
EVALUATE KPI VALUE
POST /evaluate
Body: { policy_id, kpi_id, value }
Returns: { status: "NORMAL" | "WARNING" | "CRITICAL" }
Used by Thresholds.jsx "Test KPI Evaluation" panel
========================================
*/
router.post("/", async (req, res) => {
  try {
    const { policy_id, kpi_id, value } = req.body;

    // Validation
    if (!policy_id || !kpi_id || value === undefined || value === "") {
      return res.status(400).json({
        error: "policy_id, kpi_id and value are required",
      });
    }

    const numericValue = Number(value);

    if (isNaN(numericValue)) {
      return res.status(400).json({ error: "Value must be a number" });
    }

    // Fetch threshold with operator
    const result = await pool.query(
      `SELECT t.*,
              p.name  AS policy_name,
              k.name  AS kpi_name,
              o.name  AS operator_name
       FROM thresholds t
       JOIN policies  p ON t.policy_id   = p.id
       JOIN kpis      k ON t.kpi_id      = k.id
       JOIN operators o ON t.operator_id = o.id
       WHERE t.policy_id = $1 AND t.kpi_id = $2`,
      [policy_id, kpi_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        error: "No threshold found for this policy + KPI combination",
      });
    }

    const threshold = result.rows[0];

    if (
      threshold.normal_value   === null ||
      threshold.warning_value  === null ||
      threshold.critical_value === null
    ) {
      return res.status(400).json({
        error: "Threshold values are not fully defined (normal/warning/critical required)",
      });
    }

    const normal   = Number(threshold.normal_value);
    const warning  = Number(threshold.warning_value);
    const critical = Number(threshold.critical_value);
    const operator = threshold.operator_name;

    let status = "NORMAL";

    switch (operator) {
      case "greater_than":
        if (numericValue >= critical) status = "CRITICAL";
        else if (numericValue >= warning) status = "WARNING";
        break;

      case "less_than":
        if (numericValue <= critical) status = "CRITICAL";
        else if (numericValue <= warning) status = "WARNING";
        break;

      case "equal_to":
        if (numericValue === critical) status = "CRITICAL";
        else if (numericValue === warning) status = "WARNING";
        break;

      case "between":
        // warning_value = lower bound, critical_value = upper bound
        if (numericValue >= warning && numericValue <= critical) {
          status = "WARNING";
        }
        break;

      default:
        return res.status(400).json({
          error: `Unsupported operator: ${operator}`,
        });
    }

    return res.json({
      policy:         threshold.policy_name,
      kpi:            threshold.kpi_name,
      operator,
      input_value:    numericValue,
      normal_value:   normal,
      warning_value:  warning,
      critical_value: critical,
      status,
    });

  } catch (error) {
    console.error("Evaluation error:", error);
    res.status(500).json({ error: "Internal server error while evaluating KPI" });
  }
});

module.exports = router;
