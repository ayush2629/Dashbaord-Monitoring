const path = require("path");

require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const express    = require("express");
const http       = require("http");
const WebSocket  = require("ws");
const cors       = require("cors");
const { exec }   = require("child_process");

const app    = express();
const server = http.createServer(app);

// ─────────────────────────────────────────
// Middleware
// ─────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─────────────────────────────────────────
// REST Routes
// ─────────────────────────────────────────
app.use("/technologies", require("./routes/technologies"));
app.use("/kpis",         require("./routes/kpis"));
app.use("/policies",     require("./routes/policies"));
app.use("/thresholds",   require("./routes/thresholds"));
app.use("/operators",    require("./routes/operators"));
app.use("/dashboard",    require("./routes/dashboard"));
app.use("/evaluate",     require("./routes/evaluate"));

// ─────────────────────────────────────────
// Health check
// ─────────────────────────────────────────
app.get("/health", (req, res) => res.json({ status: "ok" }));

// ─────────────────────────────────────────
// WebSocket Server — Windows Event Logs
// WindowsAlerts.jsx connects here and sends { logType }
// Server fetches logs via PowerShell and streams them back
// ─────────────────────────────────────────
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  console.log("🔌 WebSocket client connected");

  let intervalId = null;

  const sendLogs = (logType) => {
    // PowerShell command — works only on Windows
    const ps = [
      "powershell.exe",
      "-NoProfile",
      "-NonInteractive",
      "-Command",
      `"Get-WinEvent -LogName '${logType}' -MaxEvents 100 -ErrorAction Stop | ` +
        `Select-Object LevelDisplayName, TimeCreated, ProviderName, Id, TaskDisplayName | ` +
        `ConvertTo-Json -Depth 3"`,
    ].join(" ");

    exec(ps, { timeout: 20000 }, (error, stdout, stderr) => {
      if (ws.readyState !== WebSocket.OPEN) return;

      if (error) {
        console.error(`PowerShell error [${logType}]:`, stderr || error.message);
        ws.send(JSON.stringify([]));
        return;
      }

      try {
        let parsed = JSON.parse(stdout.trim());
        // PowerShell returns a single object (not array) when only 1 event exists
        if (!Array.isArray(parsed)) parsed = [parsed];
        ws.send(JSON.stringify(parsed));
      } catch (parseErr) {
        console.error("JSON parse error:", parseErr.message);
        ws.send(JSON.stringify([]));
      }
    });
  };

  ws.on("message", (message) => {
    try {
      const data = JSON.parse(message.toString());
      const logType = data.logType || "Application";

      console.log(`📋 Fetching logs: ${logType}`);

      // Send immediately on request
      sendLogs(logType);

      // Then refresh every 15 seconds
      if (intervalId) clearInterval(intervalId);
      intervalId = setInterval(() => sendLogs(logType), 15000);

    } catch (err) {
      console.error("WS message parse error:", err.message);
    }
  });

  ws.on("close", () => {
    console.log("🔌 WebSocket client disconnected");
    if (intervalId) clearInterval(intervalId);
  });

  ws.on("error", (err) => {
    console.error("WebSocket error:", err.message);
    if (intervalId) clearInterval(intervalId);
  });
});

// ─────────────────────────────────────────
// Start server
// ─────────────────────────────────────────
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 WebSocket ready on ws://localhost:${PORT}`);
});
