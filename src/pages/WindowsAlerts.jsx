import { useEffect, useState, useRef } from "react";

const levelConfig = {
  Error:       { color: "#f87171", bg: "rgba(239,68,68,0.1)",   border: "rgba(239,68,68,0.2)",   dot: "#ef4444" },
  Warning:     { color: "#f59e0b", bg: "rgba(245,158,11,0.1)",  border: "rgba(245,158,11,0.2)",  dot: "#f59e0b" },
  Critical:    { color: "#fb923c", bg: "rgba(249,115,22,0.1)",  border: "rgba(249,115,22,0.2)",  dot: "#f97316" },
  Information: { color: "#60a5fa", bg: "rgba(96,165,250,0.08)", border: "rgba(96,165,250,0.15)", dot: "#60a5fa" },
  Verbose:     { color: "#94a3b8", bg: "rgba(148,163,184,0.06)", border: "rgba(148,163,184,0.1)", dot: "#94a3b8" },
  Audit:       { color: "#34d399", bg: "rgba(52,211,153,0.08)", border: "rgba(52,211,153,0.15)", dot: "#34d399" },
};

const getLevelConfig = (level) => {
  if (!level) return levelConfig.Information;
  for (const [key, val] of Object.entries(levelConfig)) {
    if (level.toLowerCase().includes(key.toLowerCase())) return val;
  }
  return levelConfig.Information;
};

function WindowsAlerts({ logType }) {
  const [logs, setLogs] = useState([]);
  const [connected, setConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const wsRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:5000");
    wsRef.current = ws;

    ws.onopen = () => {
      setConnected(true);
      ws.send(JSON.stringify({ logType }));
    };

    ws.onmessage = (event) => {
      try {
        let data = JSON.parse(event.data);
        if (!Array.isArray(data)) data = [data];
        setLogs(data);
        setLastUpdate(new Date());
      } catch (err) {
        console.error("Parse error:", err);
      }
    };

    ws.onclose = () => setConnected(false);
    ws.onerror = () => setConnected(false);

    return () => ws.close();
  }, [logType]);

  const levelCounts = logs.reduce((acc, log) => {
    const lvl = log.LevelDisplayName || "Unknown";
    acc[lvl] = (acc[lvl] || 0) + 1;
    return acc;
  }, {});

  const topLevels = Object.entries(levelCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>
      {/* Page Header */}
      <div style={{ marginBottom: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "3px", height: "22px", background: "#f59e0b", borderRadius: "2px" }} />
            <h2 style={{ color: "#e2e8f0", fontSize: "20px", fontWeight: "600", margin: 0 }}>
              Alert Windows
            </h2>
            <span
              style={{
                padding: "3px 10px",
                background: "rgba(245,158,11,0.1)",
                border: "1px solid rgba(245,158,11,0.2)",
                borderRadius: "3px",
                color: "#f59e0b",
                fontSize: "11px",
                fontFamily: "'IBM Plex Mono', monospace",
                fontWeight: "600",
                letterSpacing: "0.06em",
              }}
            >
              {logType}
            </span>
          </div>

          {/* Connection + stats */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {lastUpdate && (
              <span style={{ color: "#334155", fontSize: "10px", fontFamily: "'IBM Plex Mono', monospace" }}>
                Updated {lastUpdate.toLocaleTimeString("en-US", { hour12: false })}
              </span>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div style={{
                width: "6px", height: "6px", borderRadius: "50%",
                background: connected ? "#22c55e" : "#ef4444",
                boxShadow: connected ? "0 0 6px #22c55e" : "none",
                animation: connected ? "pulse 2s infinite" : "none",
              }} />
              <span style={{ color: connected ? "#22c55e" : "#ef4444", fontSize: "10px", letterSpacing: "0.08em", fontFamily: "'IBM Plex Mono', monospace" }}>
                {connected ? "LIVE" : "OFFLINE"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Level summary pills */}
      {topLevels.length > 0 && (
        <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
          <span style={{ color: "#334155", fontSize: "11px", fontFamily: "'IBM Plex Mono', monospace", alignSelf: "center" }}>
            {logs.length} events —
          </span>
          {topLevels.map(([level, count]) => {
            const cfg = getLevelConfig(level);
            return (
              <span
                key={level}
                style={{
                  padding: "3px 10px",
                  borderRadius: "3px",
                  background: cfg.bg,
                  border: `1px solid ${cfg.border}`,
                  color: cfg.color,
                  fontSize: "11px",
                  fontFamily: "'IBM Plex Mono', monospace",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                <span style={{ fontWeight: "700" }}>{count}</span>
                <span style={{ opacity: 0.7 }}>{level}</span>
              </span>
            );
          })}
        </div>
      )}

      {/* Table */}
      <div
        style={{
          background: "#0b1220",
          border: "1px solid #0f1e35",
          borderRadius: "6px",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "120px 170px 1fr 90px 1fr",
            padding: "10px 20px",
            background: "#080C14",
            borderBottom: "1px solid #0f1e35",
          }}
        >
          {["Level", "Date & Time", "Source", "Event ID", "Task"].map((h) => (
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

        {/* Rows */}
        {logs.length === 0 ? (
          <div
            style={{
              padding: "60px 40px",
              textAlign: "center",
              color: "#334155",
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "12px",
            }}
          >
            {connected ? "Waiting for events…" : "WebSocket disconnected. Check server."}
          </div>
        ) : (
          logs.map((log, index) => {
            const cfg = getLevelConfig(log.LevelDisplayName);
            return (
              <div
                key={index}
                style={{
                  display: "grid",
                  gridTemplateColumns: "120px 170px 1fr 90px 1fr",
                  padding: "11px 20px",
                  borderTop: index === 0 ? "none" : "1px solid #0a1525",
                  alignItems: "center",
                  transition: "background 0.1s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.015)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                {/* Level */}
                <span>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px",
                      padding: "2px 8px",
                      borderRadius: "3px",
                      background: cfg.bg,
                      border: `1px solid ${cfg.border}`,
                      color: cfg.color,
                      fontSize: "10px",
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontWeight: "600",
                      letterSpacing: "0.04em",
                    }}
                  >
                    <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: cfg.dot, flexShrink: 0 }} />
                    {log.LevelDisplayName || "—"}
                  </span>
                </span>

                {/* Time */}
                <span style={{ color: "#64748b", fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace" }}>
                  {log.TimeCreated ? new Date(log.TimeCreated).toLocaleString("en-US", { hour12: false, month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "—"}
                </span>

                {/* Source */}
                <span style={{ color: "#94a3b8", fontSize: "12px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {log.ProviderName || "—"}
                </span>

                {/* Event ID */}
                <span style={{ color: "#e2e8f0", fontSize: "12px", fontFamily: "'IBM Plex Mono', monospace", fontWeight: "600" }}>
                  {log.Id || "—"}
                </span>

                {/* Task */}
                <span style={{ color: "#64748b", fontSize: "12px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {log.TaskDisplayName || "—"}
                </span>
              </div>
            );
          })
        )}
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}

export default WindowsAlerts;
