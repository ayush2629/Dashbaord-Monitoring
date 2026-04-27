import { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, FlaskConical } from "lucide-react";

function Thresholds() {
  const [policies, setPolicies] = useState([]);
  const [kpis, setKpis] = useState([]);
  const [operators, setOperators] = useState([]);
  const [thresholds, setThresholds] = useState([]);

  const [policyId, setPolicyId] = useState("");
  const [kpiId, setKpiId] = useState("");
  const [operatorId, setOperatorId] = useState("");
  const [normalValue, setNormalValue] = useState("");
  const [warningValue, setWarningValue] = useState("");
  const [criticalValue, setCriticalValue] = useState("");

  const [evalPolicyId, setEvalPolicyId] = useState("");
  const [evalKpiId, setEvalKpiId] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [evaluationResult, setEvaluationResult] = useState(null);
  const [evaluating, setEvaluating] = useState(false);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    const [policyRes, kpiRes, operatorRes, thresholdRes] = await Promise.all([
      axios.get("http://localhost:5000/policies"),
      axios.get("http://localhost:5000/kpis"),
      axios.get("http://localhost:5000/operators"),
      axios.get("http://localhost:5000/thresholds"),
    ]);
    setPolicies(policyRes.data);
    setKpis(kpiRes.data);
    setOperators(operatorRes.data);
    setThresholds(thresholdRes.data);
  };

  const getFilteredKpis = (selectedPolicyId) => {
    const selectedPolicy = policies.find((p) => p.id === Number(selectedPolicyId));
    if (!selectedPolicy) return [];
    return kpis.filter((kpi) => kpi.technology_id === selectedPolicy.technology_id);
  };

  const addThreshold = async () => {
    if (!policyId || !kpiId || !operatorId) return;
    await axios.post("http://localhost:5000/thresholds", {
      policy_id: policyId, kpi_id: kpiId, operator_id: operatorId,
      normal_value: normalValue, warning_value: warningValue, critical_value: criticalValue,
    });
    resetForm();
    fetchData();
  };

  const deleteThreshold = async (id) => {
    await axios.delete(`http://localhost:5000/thresholds/${id}`);
    fetchData();
  };

  const evaluateKpi = async () => {
    setEvaluating(true);
    setEvaluationResult(null);
    try {
      const response = await axios.post("http://localhost:5000/evaluate", {
        policy_id: evalPolicyId, kpi_id: evalKpiId, value: inputValue,
      });
      setEvaluationResult(response.data.status);
    } catch (e) {
      console.error(e);
    }
    setEvaluating(false);
  };

  const resetForm = () => {
    setPolicyId(""); setKpiId(""); setOperatorId("");
    setNormalValue(""); setWarningValue(""); setCriticalValue("");
  };

  const inputStyle = {
    padding: "8px 12px",
    background: "#0b1220",
    border: "1px solid #1a2540",
    borderRadius: "4px",
    color: "#e2e8f0",
    fontSize: "13px",
    fontFamily: "'IBM Plex Sans', sans-serif",
    outline: "none",
    width: "100%",
    boxSizing: "border-box",
  };

  const selectStyle = {
    ...inputStyle,
    appearance: "none",
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' stroke='%2364748b' strokeWidth='1.5' fill='none' strokeLinecap='round'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 10px center",
    paddingRight: "28px",
    cursor: "pointer",
  };

  const labelStyle = {
    color: "#475569",
    fontSize: "10px",
    fontWeight: "600",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    fontFamily: "'IBM Plex Mono', monospace",
    display: "block",
    marginBottom: "6px",
  };

  const statusConfig = {
    CRITICAL: { bg: "rgba(239,68,68,0.12)", text: "#f87171", border: "#ef4444", glow: "rgba(239,68,68,0.3)", icon: "⬤" },
    WARNING:  { bg: "rgba(245,158,11,0.12)", text: "#f59e0b", border: "#f59e0b", glow: "rgba(245,158,11,0.3)", icon: "⬤" },
    NORMAL:   { bg: "rgba(34,197,94,0.12)",  text: "#22c55e", border: "#22c55e", glow: "rgba(34,197,94,0.3)",  icon: "⬤" },
  };

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
      {/* Page Header */}
      <div style={{ marginBottom: "28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
          <div style={{ width: "3px", height: "22px", background: "#E3001B", borderRadius: "2px" }} />
          <h2 style={{ color: "#e2e8f0", fontSize: "20px", fontWeight: "600", margin: 0 }}>Threshold Management</h2>
        </div>
        <p style={{ color: "#475569", fontSize: "12px", margin: "0 0 0 13px", fontFamily: "'IBM Plex Mono', monospace" }}>
          Configure Normal / Warning / Critical thresholds per policy and KPI
        </p>
      </div>

      {/* Create Threshold Form */}
      <div style={{ background: "#0b1220", border: "1px solid #0f1e35", borderRadius: "6px", padding: "20px", marginBottom: "24px" }}>
        <div style={{ color: "#475569", fontSize: "10px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "'IBM Plex Mono', monospace", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ width: "16px", height: "1px", background: "#E3001B" }} />
          Create Threshold Rule
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px", marginBottom: "14px" }}>
          <div>
            <label style={labelStyle}>Policy</label>
            <select value={policyId} onChange={(e) => { setPolicyId(e.target.value); setKpiId(""); }} style={selectStyle}>
              <option value="">Select Policy</option>
              {policies.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>KPI</label>
            <select value={kpiId} disabled={!policyId} onChange={(e) => setKpiId(e.target.value)} style={{ ...selectStyle, opacity: policyId ? 1 : 0.4 }}>
              <option value="">Select KPI</option>
              {getFilteredKpis(policyId).map((kpi) => <option key={kpi.id} value={kpi.id}>{kpi.name}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Operator</label>
            <select value={operatorId} onChange={(e) => setOperatorId(e.target.value)} style={selectStyle}>
              <option value="">Select Operator</option>
              {operators.map((op) => <option key={op.id} value={op.id}>{op.name}</option>)}
            </select>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px", marginBottom: "18px" }}>
          {[
            { label: "Normal Value", value: normalValue, setter: setNormalValue, accent: "#22c55e" },
            { label: "Warning Value", value: warningValue, setter: setWarningValue, accent: "#f59e0b" },
            { label: "Critical Value", value: criticalValue, setter: setCriticalValue, accent: "#ef4444" },
          ].map(({ label, value, setter, accent }) => (
            <div key={label}>
              <label style={{ ...labelStyle, color: accent }}>{label}</label>
              <input
                type="number"
                placeholder="0"
                value={value}
                onChange={(e) => setter(e.target.value)}
                style={{ ...inputStyle, borderColor: value ? accent + "40" : "#1a2540" }}
                onFocus={(e) => (e.target.style.borderColor = accent + "80")}
                onBlur={(e) => (e.target.style.borderColor = value ? accent + "40" : "#1a2540")}
              />
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={addThreshold}
            style={{
              padding: "9px 22px",
              background: "#E3001B",
              border: "none",
              borderRadius: "4px",
              color: "#fff",
              fontSize: "12px",
              fontWeight: "600",
              letterSpacing: "0.05em",
              cursor: "pointer",
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
            onMouseEnter={(e) => (e.target.style.background = "#c00018")}
            onMouseLeave={(e) => (e.target.style.background = "#E3001B")}
          >
            + Add Threshold
          </button>
          <button
            onClick={resetForm}
            style={{
              padding: "9px 16px",
              background: "transparent",
              border: "1px solid #1a2540",
              borderRadius: "4px",
              color: "#64748b",
              fontSize: "12px",
              cursor: "pointer",
              fontFamily: "'IBM Plex Sans', sans-serif",
            }}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Thresholds List */}
      <div style={{ background: "#0b1220", border: "1px solid #0f1e35", borderRadius: "6px", overflow: "hidden", marginBottom: "28px" }}>
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 80px 80px 80px 60px", padding: "10px 20px", background: "#080C14", borderBottom: "1px solid #0f1e35" }}>
          {["Policy", "KPI", "Normal", "Warning", "Critical", ""].map((h) => (
            <span key={h} style={{ color: "#334155", fontSize: "10px", fontWeight: "600", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "'IBM Plex Mono', monospace" }}>{h}</span>
          ))}
        </div>

        {thresholds.map((t, idx) => (
          <div
            key={t.id}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 80px 80px 80px 60px",
              padding: "13px 20px",
              borderTop: idx === 0 ? "none" : "1px solid #0f1e35",
              alignItems: "center",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.015)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <span style={{ color: "#e2e8f0", fontSize: "13px" }}>{t.policy_name}</span>
            <span style={{ color: "#94a3b8", fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace" }}>{t.kpi_name}</span>
            <span style={{ color: "#22c55e", fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace", fontWeight: "600" }}>{t.normal_value ?? "—"}</span>
            <span style={{ color: "#f59e0b", fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace", fontWeight: "600" }}>{t.warning_value ?? "—"}</span>
            <span style={{ color: "#f87171", fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace", fontWeight: "600" }}>{t.critical_value ?? "—"}</span>
            <button
              onClick={() => deleteThreshold(t.id)}
              style={{ width: "30px", height: "30px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.12)", borderRadius: "4px", cursor: "pointer", color: "#f87171" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(239,68,68,0.18)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(239,68,68,0.06)")}
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}

        {thresholds.length === 0 && (
          <div style={{ padding: "32px", textAlign: "center", color: "#334155", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px" }}>
            No thresholds configured.
          </div>
        )}
      </div>

      {/* Test KPI Evaluation */}
      <div style={{ background: "#0b1220", border: "1px solid #0f1e35", borderRadius: "6px", padding: "20px" }}>
        <div style={{ color: "#475569", fontSize: "10px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "'IBM Plex Mono', monospace", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ width: "16px", height: "1px", background: "#818cf8" }} />
          <FlaskConical size={12} color="#818cf8" />
          Test KPI Evaluation
        </div>

        <div style={{ display: "flex", gap: "10px", alignItems: "flex-end", flexWrap: "wrap" }}>
          <div style={{ minWidth: "180px" }}>
            <label style={labelStyle}>Policy</label>
            <select value={evalPolicyId} onChange={(e) => { setEvalPolicyId(e.target.value); setEvalKpiId(""); }} style={selectStyle}>
              <option value="">Select Policy</option>
              {policies.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div style={{ minWidth: "180px" }}>
            <label style={labelStyle}>KPI</label>
            <select value={evalKpiId} disabled={!evalPolicyId} onChange={(e) => setEvalKpiId(e.target.value)} style={{ ...selectStyle, opacity: evalPolicyId ? 1 : 0.4 }}>
              <option value="">Select KPI</option>
              {getFilteredKpis(evalPolicyId).map((kpi) => <option key={kpi.id} value={kpi.id}>{kpi.name}</option>)}
            </select>
          </div>
          <div style={{ minWidth: "140px" }}>
            <label style={labelStyle}>Input Value</label>
            <input
              type="number"
              placeholder="Enter value"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "#818cf8")}
              onBlur={(e) => (e.target.style.borderColor = "#1a2540")}
            />
          </div>
          <button
            onClick={evaluateKpi}
            disabled={evaluating}
            style={{
              padding: "9px 22px",
              background: evaluating ? "#1a2540" : "#4f46e5",
              border: "none",
              borderRadius: "4px",
              color: evaluating ? "#475569" : "#fff",
              fontSize: "12px",
              fontWeight: "600",
              letterSpacing: "0.05em",
              cursor: evaluating ? "not-allowed" : "pointer",
              fontFamily: "'IBM Plex Sans', sans-serif",
              transition: "all 0.15s",
              marginBottom: "1px",
            }}
          >
            {evaluating ? "Evaluating…" : "Run Evaluation"}
          </button>
        </div>

        {evaluationResult && (() => {
          const cfg = statusConfig[evaluationResult] || statusConfig.NORMAL;
          return (
            <div style={{ marginTop: "16px", display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ color: "#475569", fontSize: "11px", fontFamily: "'IBM Plex Mono', monospace" }}>RESULT:</span>
              <span
                style={{
                  padding: "6px 20px",
                  borderRadius: "4px",
                  background: cfg.bg,
                  border: `1px solid ${cfg.border}`,
                  color: cfg.text,
                  fontSize: "13px",
                  fontWeight: "700",
                  letterSpacing: "0.1em",
                  fontFamily: "'IBM Plex Mono', monospace",
                  boxShadow: `0 0 12px ${cfg.glow}`,
                }}
              >
                {cfg.icon} {evaluationResult}
              </span>
            </div>
          );
        })()}
      </div>
    </div>
  );
}

export default Thresholds;
