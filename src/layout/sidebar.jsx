import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const KyndrylLogo = () => (
  <svg width="110" height="22" viewBox="0 0 110 22" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text
      x="0" y="17"
      fontFamily="'IBM Plex Sans', sans-serif"
      fontWeight="700"
      fontSize="18"
      letterSpacing="-0.5"
      fill="#FFFFFF"
    >
      Kyndryl
    </text>
    <rect x="0" y="20" width="110" height="1.5" fill="#E3001B" rx="1" />
  </svg>
);

const ChevronIcon = ({ open }) => (
  <svg
    width="12" height="12"
    viewBox="0 0 12 12"
    fill="none"
    style={{
      transition: "transform 0.2s ease",
      transform: open ? "rotate(180deg)" : "rotate(0deg)",
    }}
  >
    <path d="M2 4L6 8L10 4" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const navSections = [
  {
    id: "configuration",
    label: "Configuration",
    color: "#E3001B",
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M7 1.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM7 4v3l2 1" stroke="#E3001B" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    links: [
      { to: "/technologies", label: "Technologies", badge: null },
      { to: "/kpis", label: "KPIs", badge: null },
      { to: "/policies", label: "Policies", badge: null },
      { to: "/thresholds", label: "Thresholds", badge: null },
    ],
  },
  {
    id: "alerts",
    label: "Alert Windows",
    color: "#f59e0b",
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M7 1L1.5 11h11L7 1z" stroke="#f59e0b" strokeWidth="1.2" strokeLinejoin="round"/>
        <path d="M7 5.5v2.5M7 9.5h.01" stroke="#f59e0b" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    links: [
      { to: "/alerts/application", label: "Application", badge: null },
      { to: "/alerts/security", label: "Security", badge: "LIVE" },
      { to: "/alerts/setup", label: "Setup", badge: null },
      { to: "/alerts/system", label: "System", badge: null },
      { to: "/alerts/forwarded", label: "Forwarded Events", badge: null },
    ],
  },
];

function Sidebar() {
  const [openSections, setOpenSections] = useState({ configuration: true, alerts: false });
  const location = useLocation();

  const toggleSection = (id) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      style={{
        width: "220px",
        minWidth: "220px",
        background: "#080C14",
        borderRight: "1px solid #0f1e35",
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        fontFamily: "'IBM Plex Sans', sans-serif",
        position: "relative",
      }}
    >
      {/* Logo area */}
      <div
        style={{
          padding: "20px 20px 18px",
          borderBottom: "1px solid #0f1e35",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        <KyndrylLogo />
        <span
          style={{
            color: "#334155",
            fontSize: "9px",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            fontFamily: "'IBM Plex Mono', monospace",
            marginTop: "6px",
          }}
        >
          Policy Engine v2.1
        </span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "16px 0", overflowY: "auto" }}>
        {navSections.map((section) => (
          <div key={section.id} style={{ marginBottom: "4px" }}>
            {/* Section Header */}
            <button
              onClick={() => toggleSection(section.id)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 20px",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                gap: "8px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                {section.icon}
                <span
                  style={{
                    color: "#94a3b8",
                    fontSize: "10px",
                    fontWeight: "600",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  {section.label}
                </span>
              </div>
              <ChevronIcon open={openSections[section.id]} />
            </button>

            {/* Links */}
            {openSections[section.id] && (
              <div style={{ marginTop: "2px", marginBottom: "8px" }}>
                {section.links.map(({ to, label, badge }) => {
                  const isActive = location.pathname === to;
                  return (
                    <NavLink
                      key={to}
                      to={to}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "7px 20px 7px 36px",
                        textDecoration: "none",
                        background: isActive ? "rgba(227,0,27,0.08)" : "transparent",
                        borderRight: isActive ? `2px solid ${section.color}` : "2px solid transparent",
                        transition: "all 0.15s ease",
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) e.currentTarget.style.background = "transparent";
                      }}
                    >
                      <span
                        style={{
                          color: isActive ? "#e2e8f0" : "#64748b",
                          fontSize: "12px",
                          fontWeight: isActive ? "500" : "400",
                          letterSpacing: "0.02em",
                          transition: "color 0.15s",
                        }}
                      >
                        {label}
                      </span>
                      {badge && (
                        <span
                          style={{
                            background: "#f59e0b",
                            color: "#000",
                            fontSize: "8px",
                            fontWeight: "700",
                            padding: "1px 5px",
                            borderRadius: "2px",
                            letterSpacing: "0.05em",
                            fontFamily: "'IBM Plex Mono', monospace",
                          }}
                        >
                          {badge}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div
        style={{
          padding: "16px 20px",
          borderTop: "1px solid #0f1e35",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #E3001B, #7f1d1d)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "11px",
              fontWeight: "700",
              color: "#fff",
              flexShrink: 0,
            }}
          >
            KY
          </div>
          <div>
            <div style={{ color: "#e2e8f0", fontSize: "11px", fontWeight: "500" }}>
              Kyndryl Admin
            </div>
            <div style={{ color: "#334155", fontSize: "10px" }}>
              Infrastructure Ops
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
