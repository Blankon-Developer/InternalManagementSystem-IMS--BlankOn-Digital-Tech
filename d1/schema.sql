-- ====================================================================
-- Cloudflare D1 Database Schema - BlankOn Internal Management System
-- Purpose: Pre-provisioned Employee Directory, Role-Based Access Control (RBAC),
--          and SuperTokens Edge Auth Validation.
-- ====================================================================

-- 1. Tabel Master Roles & Hak Akses
CREATE TABLE IF NOT EXISTS roles (
  id TEXT PRIMARY KEY,
  name TEXT UNIQUE NOT NULL, -- 'Super Admin', 'Tech Lead', 'Project Manager', 'Senior Engineer'
  description TEXT,
  permissions TEXT NOT NULL, -- JSON Array string, contoh: '["all:read","all:write","deploy:prod","users:manage"]'
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabel Pre-provisioned Employees (Didaftarkan oleh Pengelola Sistem)
-- PENTING: Pengguna TIDAK BISA register sendiri. Hanya email yang ada di tabel ini
-- yang diizinkan menyelesaikan handshake OAuth (Google, GitHub, Microsoft, SSO).
CREATE TABLE IF NOT EXISTS employees (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL COLLATE NOCASE,
  name TEXT NOT NULL,
  role TEXT NOT NULL REFERENCES roles(name) ON UPDATE CASCADE,
  department TEXT NOT NULL,
  avatar_url TEXT,
  allowed_providers TEXT NOT NULL DEFAULT 'google,github,microsoft,sso', -- Provider yang diizinkan untuk akun ini
  status TEXT NOT NULL DEFAULT 'ACTIVE', -- 'ACTIVE', 'SUSPENDED', 'INVITED'
  created_by TEXT NOT NULL,
  last_login_at DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabel Log Audit Autentikasi SuperTokens
-- Mencatat seluruh riwayat login dan upaya penyusupan (upaya login oleh email yang tidak terdaftar di D1)
CREATE TABLE IF NOT EXISTS auth_audit_logs (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  provider TEXT NOT NULL, -- 'google', 'github', 'microsoft', 'sso'
  ip_address TEXT,
  user_agent TEXT,
  status TEXT NOT NULL, -- 'SUCCESS', 'BLOCKED_UNREGISTERED', 'BLOCKED_SUSPENDED'
  reason TEXT,
  timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 4. Tabel Kampanye Email Promosi Penawaran Layanan ke Klien
CREATE TABLE IF NOT EXISTS email_promotions (
  id TEXT PRIMARY KEY,
  recipient_company TEXT NOT NULL,
  recipient_email TEXT NOT NULL,
  pic_name TEXT NOT NULL,
  service_title TEXT NOT NULL,
  subject TEXT NOT NULL,
  offer_price TEXT NOT NULL,
  discount_badge TEXT,
  sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  status TEXT NOT NULL DEFAULT 'DELIVERED', -- 'DELIVERED', 'OPENED', 'RESPONDED'
  open_count INTEGER DEFAULT 0
);

-- Indexing untuk pencarian cepat di Cloudflare Edge
CREATE INDEX IF NOT EXISTS idx_employees_email ON employees(email);
CREATE INDEX IF NOT EXISTS idx_employees_status ON employees(status);
CREATE INDEX IF NOT EXISTS idx_audit_email_time ON auth_audit_logs(email, timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_promo_recipient ON email_promotions(recipient_email, sent_at DESC);
