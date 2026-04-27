import { useState, useEffect } from "react";

const techFields = {
  Linux: ["CPU Usage (%)", "Memory Usage (%)", "Disk Utilization (%)"],
  Windows: ["CPU Usage (%)", "RAM Usage (%)", "Event Log Errors"],
  Storage: ["IOPS", "Capacity Usage (%)", "Latency (ms)"],
  MS_SQL: ["DB Size (%)", "Query Response Time (ms)", "Active Connections"]
};

function CreatePolicy({ setPage }) {
  const [policyName, setPolicyName] = useState("");
  const [tech, setTech] = useState("");
  const [metrics, setMetrics] = useState({});
  const [editingId, setEditingId] = useState(null);

  // Load edit policy if exists
  useEffect(() => {
    const editData = JSON.parse(localStorage.getItem("editPolicy"));
    if (editData) {
      setPolicyName(editData.name);
      setTech(editData.tech);
      setMetrics(editData.metrics || {});
      setEditingId(editData.id);
      localStorage.removeItem("editPolicy");
    }
  }, []);

  const handleTechChange = (e) => {
    setTech(e.target.value);
    setMetrics({});
  };

  const handleMetricChange = (metricKey, value) => {
    setMetrics((prev) => ({
      ...prev,
      [metricKey]: value
    }));
  };

  const savePolicy = () => {
    if (!policyName || !tech) {
      alert("Please fill required fields");
      return;
    }

    let existing = JSON.parse(localStorage.getItem("policies") || "[]");

    if (editingId) {
      // Update existing
      existing = existing.map((p) =>
        p.id === editingId
          ? { ...p, name: policyName, tech, metrics }
          : p
      );
    } else {
      // Create new
      existing.push({
        id: Date.now(),
        name: policyName,
        tech,
        metrics,
        status: "Active"
      });
    }

    localStorage.setItem("policies", JSON.stringify(existing));

    alert(editingId ? "Policy Updated Successfully" : "Policy Saved Successfully");
    setPage("home");
  };

  return (
    <div>
      <h2>{editingId ? "Edit Policy" : "Create Policy"}</h2>

      <input
        placeholder="Policy Name"
        value={policyName}
        onChange={(e) => setPolicyName(e.target.value)}
      />

      <select value={tech} onChange={handleTechChange}>
        <option value="">Select Tech Spec</option>
        <option>Linux</option>
        <option>Windows</option>
        <option>Storage</option>
        <option>MS_SQL</option>
      </select>

      {tech &&
        techFields[tech].map((field) => (
          <div key={field} className="card">
            <strong>{field}</strong>

            <input
              type="number"
              placeholder="Warning Threshold"
              value={metrics[`${field}_warning`] || ""}
              onChange={(e) =>
                handleMetricChange(`${field}_warning`, e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Critical Threshold"
              value={metrics[`${field}_critical`] || ""}
              onChange={(e) =>
                handleMetricChange(`${field}_critical`, e.target.value)
              }
            />
          </div>
        ))}

      <button onClick={savePolicy}>
        {editingId ? "Update Policy" : "Save Policy"}
      </button>

      <button className="back-btn" onClick={() => setPage("home")}>
        Back
      </button>
    </div>
  );
}

export default CreatePolicy;