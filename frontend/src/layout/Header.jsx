function Header() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-US", { hour12: false });
  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div
      style={{
        background: "#080C14",
        borderBottom: "1px solid #1a2540",
        padding: "0 24px",
        height: "56px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontFamily: "'IBM Plex Mono', monospace",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      {/* Left: Breadcrumb/Title */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "3px",
            height: "20px",
            background: "#E3001B",
            borderRadius: "2px",
          }}
        />
        <span
          style={{
            color: "#94a3b8",
            fontSize: "11px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Policy Engine
        </span>
        <span style={{ color: "#334155", fontSize: "11px" }}>/</span>
        <span
          style={{
            color: "#e2e8f0",
            fontSize: "11px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Dashboard
        </span>
      </div>

      {/* Right: Status + Time */}
      <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
        {/* System status */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#22c55e",
              boxShadow: "0 0 6px #22c55e",
              animation: "pulse 2s infinite",
            }}
          />
          <span
            style={{
              color: "#22c55e",
              fontSize: "10px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Systems Operational
          </span>
        </div>

        {/* Divider */}
        <div style={{ width: "1px", height: "20px", background: "#1a2540" }} />

        {/* Clock */}
        <div style={{ textAlign: "right" }}>
          <div
            style={{ color: "#e2e8f0", fontSize: "12px", letterSpacing: "0.05em" }}
          >
            {timeStr}
          </div>
          <div
            style={{ color: "#475569", fontSize: "10px", letterSpacing: "0.08em" }}
          >
            {dateStr}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}

export default Header;
