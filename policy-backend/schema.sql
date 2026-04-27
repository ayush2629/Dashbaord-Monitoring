-- ============================================================
-- Kyndryl Policy Engine — PostgreSQL Schema
-- Run once: psql -U postgres -d policy_engine -f schema.sql
-- Or create DB first: createdb -U postgres policy_engine
-- ============================================================

-- Technologies
CREATE TABLE IF NOT EXISTS technologies (
  id   SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type VARCHAR(50)  NOT NULL DEFAULT 'Server'
);

-- KPIs
CREATE TABLE IF NOT EXISTS kpis (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  technology_id INTEGER NOT NULL REFERENCES technologies(id) ON DELETE CASCADE
);

-- Policies
CREATE TABLE IF NOT EXISTS policies (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  technology_id INTEGER NOT NULL REFERENCES technologies(id) ON DELETE CASCADE
);

-- Operators
CREATE TABLE IF NOT EXISTS operators (
  id   SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
);

-- Seed default operators
INSERT INTO operators (name) VALUES
  ('greater_than'),
  ('less_than'),
  ('equal_to'),
  ('between')
ON CONFLICT DO NOTHING;

-- Thresholds
CREATE TABLE IF NOT EXISTS thresholds (
  id             SERIAL PRIMARY KEY,
  policy_id      INTEGER NOT NULL REFERENCES policies(id)   ON DELETE CASCADE,
  kpi_id         INTEGER NOT NULL REFERENCES kpis(id)       ON DELETE CASCADE,
  operator_id    INTEGER NOT NULL REFERENCES operators(id),
  normal_value   NUMERIC,
  warning_value  NUMERIC,
  critical_value NUMERIC
);
