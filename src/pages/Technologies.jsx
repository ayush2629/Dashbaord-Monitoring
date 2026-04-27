import { useEffect, useState } from "react";
import {
  getTechnologies,
  createTechnology,
  updateTechnology,
  deleteTechnology,
  getKpisByTech,
  getPoliciesByTech,
} from "../services/api";
import axios from "axios";
import { Pencil, Trash2, Check, X, ChevronDown, ChevronUp } from "lucide-react";

const typeColors = {
  Server:     { bg: "rgba(99,102,241,0.12)", text: "#818cf8", border: "rgba(99,102,241,0.3)" },
  Database:   { bg: "rgba(20,184,166,0.12)", text: "#2dd4bf", border: "rgba(20,184,166,0.3)" },
  "Web Server":{ bg: "rgba(59,130,246,0.12)", text: "#60a5fa", border: "rgba(59,130,246,0.3)" },
  Container:  { bg: "rgba(168,85,247,0.12)", text: "#c084fc", border: "rgba(168,85,247,0.3)" },
  Cloud:      { bg: "rgba(249,115,22,0.12)", text: "#fb923c", border: "rgba(249,115,22,0.3)" },
};

const StatCard = ({ label, value, accent }) => (
  <div
    style={{
      background: "#0b1220",
      border: "1px solid #0f1e35",
      borderRadius: "6px",
      padding: "20px 24px",
      position: "relative",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 0, left: 0,
        width: "3px",
        height: "100%",
        background: accent,
        borderRadius: "6px 0 0 6px",
      }}
    />
    <div
      style={{
        color: "#475569",
        fontSize: "10px",
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        fontFamily: "'IBM Plex Mono', monospace",
        marginBottom: "8px",
      }}
    >
      {label}
    </div>
    <div
      style={{
        color: accent,
        fontSize: "28px",
        fontWeight: "700",
        fontFamily: "'IBM Plex Mono', monospace",
        lineHeight: 1,
      }}
    >
      {value ?? "—"}
    </div>
  </div>
);

function Technologies() {
  const [technologies, setTechnologies] = useState([]);
  const [summary, setSummary] = useState(null);
  const [expandedTechId, setExpandedTechId] = useState(null);
  const [kpis, setKpis] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [name, setName] = useState("");
  const [type, setType] = useState("Server");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editType, setEditType] = useState("Server");

  useEffect(() => {
    fetchTechnologies();
    fetchSummary();
  }, []);

  const fetchTechnologies = async () => {
    const res = await getTechnologies();
    setTechnologies(res.data);
  };

  const fetchSummary = async () => {
    const res = await axios.get("http://localhost:5000/dashboard/summary");
    setSummary(res.data);
  };

  const toggleExpand = async (techId) => {
    if (expandedTechId === techId) {
      setExpandedTechId(null);
      return;
    }
    const kpiRes = await getKpisByTech(techId);
    const policyRes = await getPoliciesByTech(techId);
    setKpis(kpiRes.data);
    setPolicies(policyRes.data);
    setExpandedTechId(techId);
  };

  const handleAdd = async () => {
    if (!name.trim()) return;
    await createTechnology({ name, type });
    setName("");
    fetchTechnologies();
    fetchSummary();
  };

  const handleDelete = async (id) => {
    await deleteTechnology(id);
    fetchTechnologies();
    fetchSummary();
  };

  const startEdit = (tech) => {
    setEditId(tech.id);
    setEditName(tech.name);
    setEditType(tech.type);
  };

  const saveEdit = async (id) => {
    await updateTechnology(id, { name: editName, type: editType });
    setEditId(null);
    fetchTechnologies();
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
    transition: "border-color 0.15s",
  };

  const selectStyle = {
    ...inputStyle,
    cursor: "pointer",
    appearance: "none",
    paddingRight: "28px",
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' stroke='%2364748b' strokeWidth='1.5' fill='none' strokeLinecap='round'/%3E%3C/svg%3E")`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 10px center",
  };

  const typeOptions = ["Server", "Database", "Web Server", "Container", "Cloud"];

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
      {/* Page Header */}
      <div style={{ marginBottom: "28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
          <div style={{ width: "3px", height: "22px", background: "#E3001B", borderRadius: "2px" }} />
          <h2 style={{ color: "#e2e8f0", fontSize: "20px", fontWeight: "600", margin: 0 }}>
            Technologies
          </h2>
        </div>
        <p style={{ color: "#475569", fontSize: "12px", margin: "0 0 0 13px", fontFamily: "'IBM Plex Mono', monospace" }}>
          Manage monitored infrastructure technologies
        </p>
      </div>

      {/* Summary Cards */}
      {summary && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px", marginBottom: "28px" }}>
          <StatCard label="Technologies" value={summary.total_technologies} accent="#E3001B" />
          <StatCard label="KPIs" value={summary.total_kpis} accent="#60a5fa" />
          <StatCard label="Policies" value={summary.total_policies} accent="#34d399" />
          <StatCard label="Thresholds" value={summary.total_thresholds} accent="#f59e0b" />
        </div>
      )}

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
          New Technology
        </span>
        <input
          placeholder="Technology name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          style={{ ...inputStyle, flex: 1 }}
          onFocus={(e) => (e.target.style.borderColor = "#E3001B")}
          onBlur={(e) => (e.target.style.borderColor = "#1a2540")}
        />
        <div style={{ position: "relative" }}>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            style={{ ...selectStyle, minWidth: "140px" }}
          >
            {typeOptions.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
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
            transition: "background 0.15s",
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
            gridTemplateColumns: "60px 1fr 160px 90px 90px 110px",
            padding: "10px 20px",
            background: "#080C14",
            borderBottom: "1px solid #0f1e35",
          }}
        >
          {["ID", "Name", "Type", "KPIs", "Policies", "Actions"].map((h) => (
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

        {technologies.map((tech, idx) => {
          const colors = typeColors[tech.type] || typeColors["Server"];
          const isExpanded = expandedTechId === tech.id;
          const isEditing = editId === tech.id;

          return (
            <div key={tech.id}>
              {/* Row */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "60px 1fr 160px 90px 90px 110px",
                  padding: "14px 20px",
                  borderTop: idx === 0 ? "none" : "1px solid #0f1e35",
                  alignItems: "center",
                  background: isExpanded ? "rgba(227,0,27,0.04)" : "transparent",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => { if (!isExpanded) e.currentTarget.style.background = "rgba(255,255,255,0.015)"; }}
                onMouseLeave={(e) => { if (!isExpanded) e.currentTarget.style.background = "transparent"; }}
              >
                {/* ID */}
                <span style={{ color: "#334155", fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace" }}>
                  #{String(tech.id).padStart(3, "0")}
                </span>

                {/* Name */}
                <span>
                  {isEditing ? (
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      style={{ ...inputStyle, width: "90%", fontSize: "13px" }}
                      autoFocus
                    />
                  ) : (
                    <span style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: "500" }}>
                      {tech.name}
                    </span>
                  )}
                </span>

                {/* Type */}
                <span>
                  {isEditing ? (
                    <select
                      value={editType}
                      onChange={(e) => setEditType(e.target.value)}
                      style={{ ...selectStyle, fontSize: "12px" }}
                    >
                      {typeOptions.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  ) : (
                    <span
                      style={{
                        padding: "3px 10px",
                        borderRadius: "3px",
                        background: colors.bg,
                        color: colors.text,
                        border: `1px solid ${colors.border}`,
                        fontSize: "11px",
                        fontFamily: "'IBM Plex Mono', monospace",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {tech.type}
                    </span>
                  )}
                </span>

                {/* KPIs count */}
                <span>
                  <button
                    onClick={() => toggleExpand(tech.id)}
                    style={{
                      padding: "4px 12px",
                      borderRadius: "3px",
                      background: "rgba(96,165,250,0.1)",
                      color: "#60a5fa",
                      border: "1px solid rgba(96,165,250,0.2)",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontWeight: "600",
                    }}
                  >
                    {tech.kpi_count}
                  </button>
                </span>

                {/* Policies count */}
                <span>
                  <button
                    onClick={() => toggleExpand(tech.id)}
                    style={{
                      padding: "4px 12px",
                      borderRadius: "3px",
                      background: "rgba(52,211,153,0.1)",
                      color: "#34d399",
                      border: "1px solid rgba(52,211,153,0.2)",
                      fontSize: "12px",
                      cursor: "pointer",
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontWeight: "600",
                    }}
                  >
                    {tech.policy_count}
                  </button>
                </span>

                {/* Actions */}
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  {isEditing ? (
                    <>
                      <button
                        onClick={() => saveEdit(tech.id)}
                        style={{
                          width: "30px", height: "30px",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          background: "rgba(34,197,94,0.1)",
                          border: "1px solid rgba(34,197,94,0.2)",
                          borderRadius: "4px", cursor: "pointer", color: "#22c55e",
                        }}
                        title="Save"
                      >
                        <Check size={14} />
                      </button>
                      <button
                        onClick={() => setEditId(null)}
                        style={{
                          width: "30px", height: "30px",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          background: "rgba(100,116,139,0.1)",
                          border: "1px solid rgba(100,116,139,0.2)",
                          borderRadius: "4px", cursor: "pointer", color: "#64748b",
                        }}
                        title="Cancel"
                      >
                        <X size={14} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEdit(tech)}
                        style={{
                          width: "30px", height: "30px",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          background: "rgba(96,165,250,0.08)",
                          border: "1px solid rgba(96,165,250,0.15)",
                          borderRadius: "4px", cursor: "pointer", color: "#60a5fa",
                          transition: "all 0.15s",
                        }}
                        title="Edit"
                        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(96,165,250,0.18)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(96,165,250,0.08)")}
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => handleDelete(tech.id)}
                        style={{
                          width: "30px", height: "30px",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          background: "rgba(239,68,68,0.08)",
                          border: "1px solid rgba(239,68,68,0.15)",
                          borderRadius: "4px", cursor: "pointer", color: "#f87171",
                          transition: "all 0.15s",
                        }}
                        title="Delete"
                        onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(239,68,68,0.18)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(239,68,68,0.08)")}
                      >
                        <Trash2 size={13} />
                      </button>
                      <button
                        onClick={() => toggleExpand(tech.id)}
                        style={{
                          width: "30px", height: "30px",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          background: "rgba(100,116,139,0.08)",
                          border: "1px solid rgba(100,116,139,0.15)",
                          borderRadius: "4px", cursor: "pointer", color: "#64748b",
                        }}
                        title="Expand"
                      >
                        {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Expanded Panel */}
              {isExpanded && (
                <div
                  style={{
                    background: "#070b14",
                    borderTop: "1px solid #0f1e35",
                    padding: "20px 20px 20px 80px",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "32px",
                  }}
                >
                  {[
                    { title: "KPIs", items: kpis, accent: "#60a5fa" },
                    { title: "Policies", items: policies, accent: "#34d399" },
                  ].map(({ title, items, accent }) => (
                    <div key={title}>
                      <div
                        style={{
                          color: accent,
                          fontSize: "10px",
                          fontWeight: "700",
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          fontFamily: "'IBM Plex Mono', monospace",
                          marginBottom: "10px",
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <div style={{ width: "16px", height: "1px", background: accent }} />
                        {title}
                        <span style={{ color: "#334155", fontWeight: "400" }}>({items.length})</span>
                      </div>
                      {items.length === 0 ? (
                        <span style={{ color: "#334155", fontSize: "12px" }}>None configured</span>
                      ) : (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                          {items.map((item) => (
                            <span
                              key={item.id}
                              style={{
                                padding: "4px 10px",
                                background: `rgba(${accent === "#60a5fa" ? "96,165,250" : "52,211,153"},0.08)`,
                                border: `1px solid rgba(${accent === "#60a5fa" ? "96,165,250" : "52,211,153"},0.15)`,
                                borderRadius: "3px",
                                color: accent,
                                fontSize: "11px",
                                fontFamily: "'IBM Plex Mono', monospace",
                              }}
                            >
                              {item.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {technologies.length === 0 && (
          <div style={{ padding: "40px", textAlign: "center", color: "#334155", fontFamily: "'IBM Plex Mono', monospace", fontSize: "12px" }}>
            No technologies configured. Add your first technology above.
          </div>
        )}
      </div>
    </div>
  );
}

export default Technologies;
