import { useEffect, useState } from "react";
import axios from "axios";
import { Pencil, Trash2, Check, X, ChevronDown, ChevronUp } from "lucide-react";

function Kpis() {
  const [kpis, setKpis] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [thresholds, setThresholds] = useState([]);
  const [name, setName] = useState("");
  const [technologyId, setTechnologyId] = useState("");
  const [technologies, setTechnologies] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    fetchKpis();
    fetchTechnologies();
  }, []);

  const fetchKpis = async () => {
    const res = await axios.get("http://localhost:5000/kpis");
    setKpis(res.data);
  };

  const fetchTechnologies = async () => {
    const res = await axios.get("http://localhost:5000/technologies");
    setTechnologies(res.data);
  };

  const toggleExpand = async (kpiId) => {
    if (expandedId === kpiId) { setExpandedId(null); return; }
    const res = await axios.get(`http://localhost:5000/thresholds/kpi/${kpiId}`);
    setThresholds(res.data);
    setExpandedId(kpiId);
  };

  const handleAdd = async () => {
    if (!name.trim() || !technologyId) return;
    await axios.post("http://localhost:5000/kpis", { name, technology_id: technologyId });
    setName("");
    setTechnologyId("");
    fetchKpis();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/kpis/${id}`);
    fetchKpis();
  };

  const startEdit = (kpi) => { setEditId(kpi.id); setEditName(kpi.name); };

  const saveEdit = async (id) => {
    await axios.put(`http://localhost:5000/kpis/${id}`, { name: editName });
    setEditId(null);
    fetchKpis();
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
  };

  const statusColors = {
    NORMAL:   { bg: "rgba(34,197,94,0.1)",  text: "#22c55e",  border: "rgba(34,197,94,0.2)" },
    WARNING:  { bg: "rgba(245,158,11,0.1)", text: "#f59e0b",  border: "rgba(245,158,11,0.2)" },
    CRITICAL: { bg: "rgba(239,68,68,0.1)",  text: "#f87171",  border: "rgba(239,68,68,0.2)" },
  };

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
      {/* Page Header */}
      <div style={{ marginBottom: "28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
          <div style={{ width: "3px", height: "22px", background: "#E3001B", borderRadius: "2px" }} />
          <h2 style={{ color: "#e2e8f0", fontSize: "20px", fontWeight: "600", margin: 0 }}>
            KPIs
          </h2>
        </div>
        <p style={{ color: "#475569", fontSize: "12px", margin: "0 0 0 13px", fontFamily: "'IBM Plex Mono', monospace" }}>
          Key Performance Indicators — define metrics to monitor per technology
        </p>
      </div>

      {/* Add Row */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          padding: "16px",
          background: "#0b1220",
          border: "1px solid #0f1e35",
          borderRadius: "6px",
          alignItems: "center",
        }}
      >
        <span style={{ color: "#475569", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'IBM Plex Mono', monospace", whiteSpace: "nowrap" }}>
          New KPI
        </span>
        <input
          placeholder="KPI name (e.g. CPU Usage, Memory %)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          style={{ ...inputStyle, flex: 1 }}
          onFocus={(e) => (e.target.style.borderColor = "#E3001B")}
          onBlur={(e) => (e.target.style.borderColor = "#1a2540")}
        />
        <select
          value={technologyId}
          onChange={(e) => setTechnologyId(e.target.value)}
          style={{
            ...inputStyle,
            minWidth: "160px",
            appearance: "none",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' stroke='%2364748b' strokeWidth='1.5' fill='none' strokeLinecap='round'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 10px center",
            paddingRight: "28px",
            cursor: "pointer",
          }}
        >
          <option value="">Select Technology</option>
          {technologies.map((t) => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
        <button
          onClick={handleAdd}
          style={{
            padding: "8px 20px",
            background: "#E3001B",
            border: "none",
            borderRadius: "4px",
            color: "#fff",
            fontSize: "12px",
            fontWeight: "600",
            letterSpacing: "0.05em",
            cursor: "pointer",
            fontFamily: "'IBM Plex Sans', sans-serif",
            whiteSpace: "nowrap",
          }}
          onMouseEnter={(e) => (e.target.style.background = "#c00018")}
          onMouseLeave={(e) => (e.target.style.background = "#E3001B")}
        >
          + Add
        </button>
      </div>

      {/* Table */}
      <div
        style={{
          background: "#0b1220",
          border: "1px solid #0f1e35",
          borderRadius: "6px",
          overflow: "hidden",
        }}
      >
        {/* Table Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "60px 1fr 180px 100px 110px",
            padding: "10px 20px",
            background: "#080C14",
            borderBottom: "1px solid #0f1e35",
          }}
        >
          {["ID", "KPI Name", "Technology", "Thresholds", "Actions"].map((h) => (
            <span
              key={h}
              style={{
                color: "#334155",
                fontSize: "10px",
                fontWeight: "600",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                fontFamily: "'IBM Plex Mono', monospace",
              }}
            >
              {h}
            </span>
          ))}
        </div>

        {kpis.map((kpi, idx) => {
          const isExpanded = expandedId === kpi.id;
          const isEditing = editId === kpi.id;

          return (
            <div key={kpi.id}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "60px 1fr 180px 100px 110px",
                  padding: "14px 20px",
                  borderTop: idx === 0 ? "none" : "1px solid #0f1e35",
                  alignItems: "center",
                  background: isExpanded ? "rgba(227,0,27,0.03)" : "transparent",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => { if (!isExpanded) e.currentTarget.style.background = "rgba(255,255,255,0.015)"; }}
                onMouseLeave={(e) => { if (!isExpanded) e.currentTarget.style.background = "transparent"; }}
              >
                <span style={{ color: "#334155", fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace" }}>
                  #{String(kpi.id).padStart(3, "0")}
                </span>

                <span>
                  {isEditing ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      style={{ ...inputStyle, width: "80%" }}
                      autoFocus
                    />
                  ) : (
                    <span style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: "500" }}>
                      {kpi.name}
                    </span>
                  )}
                </span>

                <span>
                  <span
                    style={{
                      padding: "3px 10px",
                      borderRadius: "3px",
                      background: "rgba(99,102,241,0.1)",
                      color: "#818cf8",
                      border: "1px solid rgba(99,102,241,0.2)",
                      fontSize: "11px",
                      fontFamily: "'IBM Plex Mono', monospace",
                    }}
                  >
                    {kpi.technology_name}
                  </span>
                </span>

                <span>
                  <button
                    onClick={() => toggleExpand(kpi.id)}
                    style={{
                      padding: "4px 12px",
                      borderRadius: "3px",
                      background: "rgba(245,158,11,0.1)",
                      color: "#f59e0b",
                      border: "1px solid rgba(245,158,11,0.2)",
                      fontSize: "11px",
                      cursor: "pointer",
                      fontFamily: "'IBM Plex Mono', monospace",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    View {isExpanded ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                  </button>
                </span>

                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  {isEditing ? (
                    <>
                      <button
                        onClick={() => saveEdit(kpi.id)}
                        style={{ width: "30px", height: "30px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: "4px", cursor: "pointer", color: "#22c55e" }}
                      ><Check size={14} /></button>
                      <button
                        onClick={() => setEditId(null)}
                        style={{ width: "30px", height: "30px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(100,116,139,0.1)", border: "1px solid rgba(100,116,139,0.2)", borderRadius: "4px", cursor: "pointer", color: "#64748b" }}
                      ><X size={14} /></button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEdit(kpi)}
                        style={{ width: "30px", height: "30px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(96,165,250,0.08)", border: "1px solid rgba(96,165,250,0.15)", borderRadius: "4px", cursor: "pointer", color: "#60a5fa" }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(96,165,250,0.18)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(96,165,250,0.08)")}
                      ><Pencil size={13} /></button>
                      <button
                        onClick={() => handleDelete(kpi.id)}
                        style={{ width: "30px", height: "30px", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", borderRadius: "4px", cursor: "pointer", color: "#f87171" }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(239,68,68,0.18)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(239,68,68,0.08)")}
                      ><Trash2 size={13} /></button>
                    </>
                  )}
                </div>
              </div>

              {/* Expanded thresholds */}
              {isExpanded && (
                <div
                  style={{
                    background: "#070b14",
                    borderTop: "1px solid #0f1e35",
                    padding: "16px 20px 16px 80px",
                  }}
                >
                  <div style={{ color: "#f59e0b", fontSize: "10px", fontWeight: "700", letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "'IBM Plex Mono', monospace", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                    <div style={{ width: "16px", height: "1px", background: "#f59e0b" }} />
                    Thresholds
                  </div>
                  {thresholds.length === 0 ? (
                    <span style={{ color: "#334155", fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace" }}>No thresholds configured.</span>
                  ) : (
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {thresholds.map((t) => (
                        <div
                          key={t.id}
                          style={{
                            padding: "6px 14px",
                            background: "rgba(245,158,11,0.08)",
                            border: "1px solid rgba(245,158,11,0.15)",
                            borderRadius: "3px",
                            color: "#f59e0b",
                            fontSize: "12px",
                            fontFamily: "'IBM Plex Mono', monospace",
                          }}
                        >
                          {t.operator} {t.value}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {kpis.length === 0 && (
          <div style={{ padding: "40px", textAlign: "center", color: "#334155", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px" }}>
            No KPIs defined. Add your first KPI above.
          </div>
        )}
      </div>
    </div>
  );
}

export default Kpis;
