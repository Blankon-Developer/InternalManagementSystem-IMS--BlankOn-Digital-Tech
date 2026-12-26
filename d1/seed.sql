-- ====================================================================
-- Cloudflare D1 Database Seed Data - BlankOn IMS
-- ====================================================================

-- 1. Insert Master Roles
INSERT OR REPLACE INTO roles (id, name, description, permissions) VALUES
('role-01', 'Super Admin', 'Akses penuh ke seluruh sistem, billing, D1 employee management, dan deployment', '["all:read","all:write","employees:manage","deploy:prod","infrastructure:control","audit:read"]'),
('role-02', 'Tech Lead', 'Manajemen arsitektur teknis, CI/CD, review kode, dan delegasi sprint', '["projects:read","projects:write","code:review","deploy:staging","infrastructure:view","audit:read"]'),
('role-03', 'Project Manager', 'Manajemen timeline proyek, koordinasi client, anggaran, dan kapasitas tim', '["projects:read","projects:write","clients:manage","finance:view","team:view"]'),
('role-04', 'Senior Engineer', 'Implementasi teknis fitur, task sprint, dan observabilitas aplikasi', '["projects:read","tasks:write","code:submit","team:view"]');

-- 2. Insert Pre-provisioned Employees
-- Hanya akun-akun di bawah ini yang dapat login melalui Google, GitHub, Microsoft, atau SSO!
INSERT OR REPLACE INTO employees (id, email, name, role, department, avatar_url, allowed_providers, status, created_by) VALUES
('emp-01', 'prastio@blankon.tech', 'Pras Tio Rifki Wijaya', 'Super Admin', 'Executive & Core Architecture', '/foto-prastio.jpg', 'google,github,microsoft,sso', 'ACTIVE', 'SYSTEM_INIT'),
('emp-02', 'harun@blankon.tech', 'Harun Al Rasyid', 'Tech Lead', 'Cloud & Distributed Systems', '/foto-harun.jpg', 'google,github,microsoft,sso', 'ACTIVE', 'emp-01'),
('emp-03', 'galang@blankon.tech', 'Galang Chandro', 'Project Manager', 'Delivery & Client Engagements', '/foto-galang.jpg', 'google,github,microsoft,sso', 'ACTIVE', 'emp-01'),
('emp-04', 'nikolas@blankon.tech', 'Nikolas Gibbons', 'Senior Engineer', 'Backend & Web3 Core', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&q=80', 'google,github,microsoft', 'ACTIVE', 'emp-02'),
('emp-05', 'zahra@blankon.tech', 'Zahra Christensen', 'Senior Engineer', 'UI/UX & Mobile Engineering', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&q=80', 'google,microsoft,sso', 'ACTIVE', 'emp-02'),
('emp-06', 'lucas@blankon.tech', 'Lucas Vance', 'Senior Engineer', 'Blockchain Protocol Engineer', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80', 'github,google', 'ACTIVE', 'emp-02'),
('emp-07', 'oliver@blankon.tech', 'Oliver Scott', 'Senior Engineer', 'DevOps & Cloud Security', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&q=80', 'github,microsoft,sso', 'ACTIVE', 'emp-02');

-- 3. Initial Audit Logs
INSERT OR REPLACE INTO auth_audit_logs (id, email, provider, ip_address, status, reason, timestamp) VALUES
('log-01', 'prastio@blankon.tech', 'google', '103.144.170.2', 'SUCCESS', 'OAuth Google Workspace verified with D1 record', datetime('now', '-10 minutes')),
('log-02', 'unknown.guest@gmail.com', 'google', '180.252.12.89', 'BLOCKED_UNREGISTERED', 'Email is not pre-provisioned in Cloudflare D1 employees table', datetime('now', '-25 minutes')),
('log-03', 'harun@blankon.tech', 'github', '114.125.45.19', 'SUCCESS', 'OAuth GitHub verified with D1 record', datetime('now', '-1 hour')),
('log-04', 'suspicious@external.org', 'microsoft', '202.67.40.11', 'BLOCKED_UNREGISTERED', 'Unauthorized external attempt blocked by SuperTokens D1 hook', datetime('now', '-2 hours'));
