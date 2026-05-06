import { useEffect, useState } from "react";
import axios from "axios";
import { Trash2 } from "lucide-react";

const techAccents = [
  { bg: "rgba(227,0,27,0.08)",   text: "#E3001B",  border: "rgba(227,0,27,0.2)" },
  { bg: "rgba(96,165,250,0.08)", text: "#60a5fa",  border: "rgba(96,165,250,0.2)" },
  { bg: "rgba(52,211,153,0.08)", text: "#34d399",  border: "rgba(52,211,153,0.2)" },
  { bg: "rgba(168,85,247,0.08)", text: "#c084fc",  border: "rgba(168,85,247,0.2)" },
  { bg: "rgba(245,158,11,0.08)", text: "#f59e0b",  border: "rgba(245,158,11,0.2)" },
];

function Policies() {
  const [technologies, setTechnologies] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [name, setName] = useState("");
  const [selectedTech, setSelectedTech] = useState("");

  useEffect(() => {
    fetchTechnologies();
    fetchPolicies();
  }, []);

  const fetchTechnologies = async () => {
    try {
      const res = await axios.get("http://localhost:5000/technologies");
      setTechnologies(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchPolicies = async () => {
    try {
      const res = await axios.get("http://localhost:5000/policies");
      setPolicies(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addPolicy = async () => {
    if (!name.trim() || !selectedTech) return;
    try {
      await axios.post("http://localhost:5000/policies", {
        name,
        technology_id: selectedTech,
      });
      setName("");
      setSelectedTech("");
      fetchPolicies();
    } catch (err) {
      console.error(err);
    }
  };

  const deletePolicy = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/policies/${id}`);
      fetchPolicies();
    } catch (err) {
      console.error(err);
    }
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

  const totalPolicies = policies.length;
  const activeTechs = technologies.filter((tech) =>
    policies.some((p) => p.technology_id === tech.id)
  ).length;

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
      {/* Page Header */}
      <div style={{ marginBottom: "28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
          <div style={{ width: "3px", height: "22px", background: "#E3001B", borderRadius: "2px" }} />
          <h2 style={{ color: "#e2e8f0", fontSize: "20px", fontWeight: "600", margin: 0 }}>
            Policies
          </h2>
        </div>
        <p style={{ color: "#475569", fontSize: "12px", margin: "0 0 0 13px", fontFamily: "'IBM Plex Mono', monospace" }}>
          Define monitoring policies per technology group
        </p>
      </div>

      {/* Stats row */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
        {[
          { label: "Total Policies", value: totalPolicies, accent: "#E3001B" },
          { label: "Technologies Covered", value: activeTechs, accent: "#60a5fa" },
        ].map(({ label, value, accent }) => (
          <div
            key={label}
            style={{
              padding: "14px 20px",
              background: "#0b1220",
              border: "1px solid #0f1e35",
              borderRadius: "6px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", top: 0, left: 0, width: "3px", height: "100%", background: accent }} />
            <div style={{ color: accent, fontSize: "24px", fontWeight: "700", fontFamily: "'IBM Plex Mono', monospace" }}>
              {value}
            </div>
            <div style={{ color: "#475569", fontSize: "11px", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'IBM Plex Mono', monospace" }}>
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Add Policy Form */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "28px",
          padding: "16px",
          background: "#0b1220",
          border: "1px solid #0f1e35",
          borderRadius: "6px",
          alignItems: "center",
        }}
      >
        <span style={{ color: "#475569", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'IBM Plex Mono', monospace", whiteSpace: "nowrap" }}>
          New Policy
        </span>
        <input
          type="text"
          placeholder="Policy name (e.g. Production Server Baseline)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addPolicy()}
          style={{ ...inputStyle, flex: 1 }}
          onFocus={(e) => (e.target.style.borderColor = "#E3001B")}
          onBlur={(e) => (e.target.style.borderColor = "#1a2540")}
        />
        <select
          value={selectedTech}
          onChange={(e) => setSelectedTech(e.target.value)}
          style={{
            ...inputStyle,
            minWidth: "180px",
            appearance: "none",
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' stroke='%2364748b' strokeWidth='1.5' fill='none' strokeLinecap='round'/%3E%3C/svg%3E")`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 10px center",
            paddingRight: "28px",
            cursor: "pointer",
          }}
        >
          <option value="">Select Technology</option>
          {technologies.map((tech) => (
            <option key={tech.id} value={tech.id}>{tech.name}</option>
          ))}
        </select>
        <button
          onClick={addPolicy}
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
          + Add Policy
        </button>
      </div>

      {/* Grouped by Technology */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {technologies.map((tech, techIdx) => {
          const techPolicies = policies.filter((p) => p.technology_id === tech.id);
          if (techPolicies.length === 0) return null;
          const accent = techAccents[techIdx % techAccents.length];

          return (
            <div
              key={tech.id}
              style={{
                background: "#0b1220",
                border: "1px solid #0f1e35",
                borderRadius: "6px",
                overflow: "hidden",
              }}
            >
              {/* Group Header */}
              <div
                style={{
                  padding: "12px 20px",
                  background: "#080C14",
                  borderBottom: "1px solid #0f1e35",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: accent.text, boxShadow: `0 0 6px ${accent.text}` }} />
                  <span style={{ color: accent.text, fontSize: "12px", fontWeight: "600", letterSpacing: "0.06em", fontFamily: "'IBM Plex Mono', monospace" }}>
                    {tech.name}
                  </span>
                </div>
                <span
                  style={{
                    padding: "2px 8px",
                    borderRadius: "3px",
                    background: accent.bg,
                    border: `1px solid ${accent.border}`,
                    color: accent.text,
                    fontSize: "10px",
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontWeight: "600",
                  }}
                >
                  {techPolicies.length} {techPolicies.length === 1 ? "policy" : "policies"}
                </span>
              </div>

              {/* Policy List */}
              {techPolicies.map((policy, pIdx) => (
                <div
                  key={policy.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 20px",
                    borderTop: pIdx === 0 ? "none" : "1px solid #0a1525",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.015)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ color: "#334155", fontSize: "11px", fontFamily: "'IBM Plex Mono', monospace" }}>
                      #{String(policy.id).padStart(3, "0")}
                    </span>
                    <span style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: "400" }}>
                      {policy.name}
                    </span>
                  </div>
                  <button
                    onClick={() => deletePolicy(policy.id)}
                    style={{
                      width: "30px", height: "30px",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: "rgba(239,68,68,0.06)",
                      border: "1px solid rgba(239,68,68,0.12)",
                      borderRadius: "4px",
                      cursor: "pointer",
                      color: "#ef4444",
                      transition: "all 0.15s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(239,68,68,0.18)")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(239,68,68,0.06)")}
                    title="Delete policy"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {policies.length === 0 && (
        <div
          style={{
            padding: "60px 40px",
            textAlign: "center",
            color: "#334155",
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: "12px",
            background: "#0b1220",
            border: "1px solid #0f1e35",
            borderRadius: "6px",
          }}
        >
          No policies defined. Create your first policy above.
        </div>
      )}
    </div>
  );
}

export default Policies;
