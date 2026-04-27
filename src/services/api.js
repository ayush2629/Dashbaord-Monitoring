import axios from "axios";

const BASE = "http://localhost:5000";

// ─────────────────────────────────────────
// Technologies
// Used by: Technologies.jsx, Policies.jsx, KPIs.jsx, Thresholds.jsx
// ─────────────────────────────────────────
export const getTechnologies   = ()          => axios.get(`${BASE}/technologies`);
export const createTechnology  = (data)      => axios.post(`${BASE}/technologies`, data);
export const updateTechnology  = (id, data)  => axios.put(`${BASE}/technologies/${id}`, data);
export const deleteTechnology  = (id)        => axios.delete(`${BASE}/technologies/${id}`);

// Used by Technologies.jsx expand panel
export const getKpisByTech     = (techId)    => axios.get(`${BASE}/kpis/technology/${techId}`);
export const getPoliciesByTech = (techId)    => axios.get(`${BASE}/policies/technology/${techId}`);

// ─────────────────────────────────────────
// KPIs
// Used by: KPIs.jsx, Thresholds.jsx
// ─────────────────────────────────────────
export const getKpis   = ()          => axios.get(`${BASE}/kpis`);
export const createKpi = (data)      => axios.post(`${BASE}/kpis`, data);
export const updateKpi = (id, data)  => axios.put(`${BASE}/kpis/${id}`, data);
export const deleteKpi = (id)        => axios.delete(`${BASE}/kpis/${id}`);

// ─────────────────────────────────────────
// Policies
// Used by: Policies.jsx, Thresholds.jsx
// ─────────────────────────────────────────
export const getPolicies   = ()          => axios.get(`${BASE}/policies`);
export const createPolicy  = (data)      => axios.post(`${BASE}/policies`, data);
export const updatePolicy  = (id, data)  => axios.put(`${BASE}/policies/${id}`, data);
export const deletePolicy  = (id)        => axios.delete(`${BASE}/policies/${id}`);

// ─────────────────────────────────────────
// Thresholds
// Used by: Thresholds.jsx, KPIs.jsx
// ─────────────────────────────────────────
export const getThresholds      = ()          => axios.get(`${BASE}/thresholds`);
export const getThresholdsByKpi = (kpiId)     => axios.get(`${BASE}/thresholds/kpi/${kpiId}`);
export const createThreshold    = (data)      => axios.post(`${BASE}/thresholds`, data);
export const updateThreshold    = (id, data)  => axios.put(`${BASE}/thresholds/${id}`, data);
export const deleteThreshold    = (id)        => axios.delete(`${BASE}/thresholds/${id}`);

// ─────────────────────────────────────────
// Operators
// Used by: Thresholds.jsx
// ─────────────────────────────────────────
export const getOperators   = ()      => axios.get(`${BASE}/operators`);
export const createOperator = (data)  => axios.post(`${BASE}/operators`, data);
export const deleteOperator = (id)    => axios.delete(`${BASE}/operators/${id}`);

// ─────────────────────────────────────────
// Dashboard
// Used by: Technologies.jsx stat cards
// ─────────────────────────────────────────
export const getDashboardSummary = () => axios.get(`${BASE}/dashboard/summary`);

// ─────────────────────────────────────────
// Evaluate
// Used by: Thresholds.jsx test panel
// ─────────────────────────────────────────
export const evaluateKpi = (data) => axios.post(`${BASE}/evaluate`, data);
