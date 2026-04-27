import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./layout/sidebar";
import Header from "./layout/Header";

import Technologies from "./pages/Technologies";
import KPIs from "./pages/KPIs";
import Policies from "./pages/Policies";
import Thresholds from "./pages/Thresholds";
import WindowsAlerts from "./pages/WindowsAlerts";

import "./index.css";

function App() {
  return (
    <Router>
      <div className="flex min-h-screen" style={{ background: "#070b14", color: "#e2e8f0" }}>

        {/* Sidebar */}
        <Sidebar />

        {/* Main */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>

          {/* Header */}
          <Header />

          {/* Page Content */}
          <div
            style={{
              flex: 1,
              padding: "28px 32px",
              background: "#070b14",
              overflowY: "auto",
              minHeight: 0,
            }}
          >
            <Routes>
              <Route path="/" element={<Technologies />} />
              <Route path="/technologies" element={<Technologies />} />
              <Route path="/kpis" element={<KPIs />} />
              <Route path="/policies" element={<Policies />} />
              <Route path="/thresholds" element={<Thresholds />} />
              <Route path="/alerts/application" element={<WindowsAlerts logType="Application" />} />
              <Route path="/alerts/security" element={<WindowsAlerts logType="Security" />} />
              <Route path="/alerts/system" element={<WindowsAlerts logType="System" />} />
              <Route path="/alerts/setup" element={<WindowsAlerts logType="Setup" />} />
              <Route path="/alerts/forwarded" element={<WindowsAlerts logType="ForwardedEvents" />} />
            </Routes>
          </div>

        </div>
      </div>
    </Router>
  );
}

export default App;
