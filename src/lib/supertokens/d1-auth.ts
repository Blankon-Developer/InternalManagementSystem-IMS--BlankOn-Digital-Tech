/**
 * Cloudflare D1 Auth Validator & Employee Directory
 * Integrasi antara SuperTokens Third-Party Handshake dan Database Cloudflare D1
 */

export interface D1Employee {
  id: string;
  email: string;
  name: string;
  role: "Super Admin" | "Tech Lead" | "Project Manager" | "Senior Engineer";
  department: string;
  avatar_url?: string;
  allowed_providers: string; // 'google,github,microsoft,sso'
  status: "ACTIVE" | "SUSPENDED" | "INVITED";
  created_by: string;
  last_login_at?: string;
  created_at?: string;
}

export interface D1AuditLog {
  id: string;
  email: string;
  provider: "google" | "github" | "microsoft" | "sso";
  ip_address: string;
  status: "SUCCESS" | "BLOCKED_UNREGISTERED" | "BLOCKED_SUSPENDED";
  reason: string;
  timestamp: string;
}

export interface D1Role {
  name: string;
  description: string;
  permissions: string[];
}

// Initial default pre-registered accounts matching d1/seed.sql
const DEFAULT_PRE_REGISTERED_EMPLOYEES: D1Employee[] = [
  {
    id: "emp-01",
    email: "prastio@blankon.tech",
    name: "Pras Tio Rifki Wijaya",
    role: "Super Admin",
    department: "Executive & Core Architecture",
    avatar_url: "/foto-prastio.jpg",
    allowed_providers: "google,github,microsoft,sso",
    status: "ACTIVE",
    created_by: "SYSTEM_INIT",
    created_at: "2026-01-01 00:00:00",
  },
  {
    id: "emp-02",
    email: "harun@blankon.tech",
    name: "Harun Al Rasyid",
    role: "Tech Lead",
    department: "Cloud & Distributed Systems",
    avatar_url: "/foto-harun.jpg",
    allowed_providers: "google,github,microsoft,sso",
    status: "ACTIVE",
    created_by: "emp-01",
    created_at: "2026-01-05 00:00:00",
  },
  {
    id: "emp-03",
    email: "galang@blankon.tech",
    name: "Galang Chandro",
    role: "Project Manager",
    department: "Delivery & Client Engagements",
    avatar_url: "/foto-galang.jpg",
    allowed_providers: "google,github,microsoft,sso",
    status: "ACTIVE",
    created_by: "emp-01",
    created_at: "2026-01-10 00:00:00",
  },
  {
    id: "emp-04",
    email: "nikolas@blankon.tech",
    name: "Nikolas Gibbons",
    role: "Senior Engineer",
    department: "Backend & Web3 Core",
    avatar_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&q=80",
    allowed_providers: "google,github,microsoft",
    status: "ACTIVE",
    created_by: "emp-02",
    created_at: "2026-01-15 00:00:00",
  },
  {
    id: "emp-05",
    email: "zahra@blankon.tech",
    name: "Zahra Christensen",
    role: "Senior Engineer",
    department: "UI/UX & Mobile Engineering",
    avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&q=80",
    allowed_providers: "google,microsoft,sso",
    status: "ACTIVE",
    created_by: "emp-02",
    created_at: "2026-02-01 00:00:00",
  },
  {
    id: "emp-06",
    email: "lucas@blankon.tech",
    name: "Lucas Vance",
    role: "Senior Engineer",
    department: "Blockchain Protocol Engineer",
    avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80",
    allowed_providers: "github,google",
    status: "ACTIVE",
    created_by: "emp-02",
    created_at: "2026-02-10 00:00:00",
  },
  {
    id: "emp-07",
    email: "oliver@blankon.tech",
    name: "Oliver Scott",
    role: "Senior Engineer",
    department: "DevOps & Cloud Security",
    avatar_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&q=80",
    allowed_providers: "github,microsoft,sso",
    status: "ACTIVE",
    created_by: "emp-02",
    created_at: "2026-02-15 00:00:00",
  },
];

const INITIAL_LOGS: D1AuditLog[] = [
  {
    id: "log-01",
    email: "prastio@blankon.tech",
    provider: "google",
    ip_address: "103.144.170.2",
    status: "SUCCESS",
    reason: "OAuth Google Workspace verified with D1 record. Role: Super Admin",
    timestamp: "10 minutes ago",
  },
  {
    id: "log-02",
    email: "unknown.applicant@gmail.com",
    provider: "google",
    ip_address: "180.252.12.89",
    status: "BLOCKED_UNREGISTERED",
    reason: "Akses ditolak: Email tidak terdaftar dalam database Cloudflare D1. Registrasi mandiri dinonaktifkan.",
    timestamp: "25 minutes ago",
  },
  {
    id: "log-03",
    email: "harun@blankon.tech",
    provider: "github",
    ip_address: "114.125.45.19",
    status: "SUCCESS",
    reason: "OAuth GitHub Enterprise verified with D1 record. Role: Tech Lead",
    timestamp: "1 hour ago",
  },
  {
    id: "log-04",
    email: "unauthorized.vendor@outlook.com",
    provider: "microsoft",
    ip_address: "202.67.40.11",
    status: "BLOCKED_UNREGISTERED",
    reason: "Upaya login OAuth ditolak oleh SuperTokens D1 hook.",
    timestamp: "2 hours ago",
  },
];

export const ROLE_PERMISSIONS: Record<string, D1Role> = {
  "Super Admin": {
    name: "Super Admin",
    description: "Akses penuh ke seluruh sistem, billing, D1 employee management, dan deployment",
    permissions: ["all:read", "all:write", "employees:manage", "deploy:prod", "infrastructure:control", "audit:read"],
  },
  "Tech Lead": {
    name: "Tech Lead",
    description: "Manajemen arsitektur teknis, CI/CD, review kode, dan delegasi sprint",
    permissions: ["projects:read", "projects:write", "code:review", "deploy:staging", "infrastructure:view", "audit:read"],
  },
  "Project Manager": {
    name: "Project Manager",
    description: "Manajemen timeline proyek, koordinasi client, anggaran, dan kapasitas tim",
    permissions: ["projects:read", "projects:write", "clients:manage", "finance:view", "team:view"],
  },
  "Senior Engineer": {
    name: "Senior Engineer",
    description: "Implementasi teknis fitur, task sprint, dan observabilitas aplikasi",
    permissions: ["projects:read", "tasks:write", "code:submit", "team:view"],
  },
};

/**
 * Penyimpanan lokal / Cache di browser agar demo dan preview interaktif berjalan lancar.
 * Saat berjalan di Cloudflare Workers/Pages Functions, ini dapat memanggil env.DB.
 */
class D1Store {
  private getStorageKey(key: string) {
    return `blankon_d1_${key}`;
  }

  getEmployees(): D1Employee[] {
    if (typeof window === "undefined") return DEFAULT_PRE_REGISTERED_EMPLOYEES;
    try {
      const data = localStorage.getItem(this.getStorageKey("employees"));
      return data ? JSON.parse(data) : DEFAULT_PRE_REGISTERED_EMPLOYEES;
    } catch {
      return DEFAULT_PRE_REGISTERED_EMPLOYEES;
    }
  }

  saveEmployees(employees: D1Employee[]) {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(this.getStorageKey("employees"), JSON.stringify(employees));
    } catch (e) {
      console.error("Failed to save to D1 store", e);
    }
  }

  getAuditLogs(): D1AuditLog[] {
    if (typeof window === "undefined") return INITIAL_LOGS;
    try {
      const data = localStorage.getItem(this.getStorageKey("audit_logs"));
      return data ? JSON.parse(data) : INITIAL_LOGS;
    } catch {
      return INITIAL_LOGS;
    }
  }

  addAuditLog(log: Omit<D1AuditLog, "id" | "timestamp">) {
    const logs = this.getAuditLogs();
    const newEntry: D1AuditLog = {
      ...log,
      id: `log-${Date.now()}`,
      timestamp: "Just now",
    };
    const updated = [newEntry, ...logs.slice(0, 49)];
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(this.getStorageKey("audit_logs"), JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to write log", e);
      }
    }
    return newEntry;
  }
}

export const d1Store = new D1Store();

/**
 * SuperTokens Pre-Sign In Hook & D1 Account Verifier
 * Memverifikasi apakah email yang diterima dari OAuth pihak ketiga (Google, GitHub, Microsoft, SSO)
 * sudah terdaftar dan aktif di Cloudflare D1.
 * JIKA TIDAK: GAGALKAN LOGIN dan tolak akses!
 */
export async function verifyEmployeeFromThirdParty(
  email: string,
  provider: "google" | "github" | "microsoft" | "sso"
): Promise<{
  success: boolean;
  employee?: D1Employee;
  roleData?: D1Role;
  errorTitle?: string;
  errorMessage?: string;
}> {
  // Normalisasi email
  const normalizedEmail = email.trim().toLowerCase();
  const employees = d1Store.getEmployees();

  // Cari di database D1
  const employee = employees.find((e) => e.email.toLowerCase() === normalizedEmail);

  // KASUS 1: Email TIDAK ADA di D1 (Mencoba register mandiri tanpa izin)
  if (!employee) {
    d1Store.addAuditLog({
      email: normalizedEmail,
      provider,
      ip_address: "103.144.170.x (Edge Client)",
      status: "BLOCKED_UNREGISTERED",
      reason: `Percobaan login via ${provider.toUpperCase()} diblokir: Email belum didaftarkan oleh Pengelola Sistem di Cloudflare D1.`,
    });

    return {
      success: false,
      errorTitle: "Akun Belum Terdaftar",
      errorMessage: `Email "${normalizedEmail}" belum didaftarkan di sistem ini. Registrasi mandiri dinonaktifkan. Silakan hubungi Administrator BlankOn Digital Tech untuk mengurus hak akses dan role Anda.`,
    };
  }

  // KASUS 2: Akun D1 berstatus DITANGGUHKAN (SUSPENDED)
  if (employee.status === "SUSPENDED") {
    d1Store.addAuditLog({
      email: normalizedEmail,
      provider,
      ip_address: "103.144.170.x (Edge Client)",
      status: "BLOCKED_SUSPENDED",
      reason: `Akses ditolak: Akun ${employee.name} berstatus SUSPENDED oleh pengelola sistem.`,
    });

    return {
      success: false,
      errorTitle: "Akses Ditangguhkan",
      errorMessage: `Akun "${employee.name}" saat ini dinonaktifkan oleh Administrator. Hubungi pengelola sistem.`,
    };
  }

  // KASUS 3: Provider yang digunakan tidak diizinkan untuk akun ini
  const allowed = employee.allowed_providers.split(",").map((p) => p.trim().toLowerCase());
  if (!allowed.includes(provider.toLowerCase())) {
    return {
      success: false,
      errorTitle: "Metode Login Tidak Diizinkan",
      errorMessage: `Akun Anda hanya diizinkan login melalui: ${employee.allowed_providers.toUpperCase()}. Anda mencoba login melalui ${provider.toUpperCase()}.`,
    };
  }

  // KASUS 4: SUKSES - Ambil Role & Permissions yang telah diurus oleh Pengelola Sistem
  const roleData = ROLE_PERMISSIONS[employee.role] || ROLE_PERMISSIONS["Senior Engineer"];

  d1Store.addAuditLog({
    email: normalizedEmail,
    provider,
    ip_address: "103.144.170.x (Edge Client)",
    status: "SUCCESS",
    reason: `SuperTokens Auth verified with Cloudflare D1. Role assigned: ${employee.role}`,
  });

  return {
    success: true,
    employee,
    roleData,
  };
}

/**
 * Menambahkan Karyawan Baru ke Cloudflare D1 (Khusus Pengelola Sistem / Admin)
 * Fungsi ini digunakan oleh pengelola sistem untuk mendaftarkan akun sebelum karyawan login.
 */
export function preRegisterEmployeeInD1(
  data: Omit<D1Employee, "id" | "created_at">
): { success: boolean; employee?: D1Employee; error?: string } {
  const employees = d1Store.getEmployees();
  const normalizedEmail = data.email.trim().toLowerCase();

  if (employees.some((e) => e.email.toLowerCase() === normalizedEmail)) {
    return { success: false, error: "Email karyawan sudah terdaftar di database D1." };
  }

  const newEmployee: D1Employee = {
    ...data,
    id: `emp-${Date.now().toString().slice(-4)}`,
    email: normalizedEmail,
    created_at: new Date().toISOString(),
  };

  const updated = [...employees, newEmployee];
  d1Store.saveEmployees(updated);

  return { success: true, employee: newEmployee };
}

/**
 * Mengubah Role atau Status Karyawan di D1
 */
export function updateEmployeeInD1(
  id: string,
  updates: Partial<Pick<D1Employee, "role" | "status" | "department" | "allowed_providers">>
): boolean {
  const employees = d1Store.getEmployees();
  const index = employees.findIndex((e) => e.id === id);
  if (index === -1) return false;

  employees[index] = { ...employees[index], ...updates };
  d1Store.saveEmployees(employees);
  return true;
}

/**
 * Menghapus akun karyawan dari D1 (mencabut akses login)
 */
export function deleteEmployeeFromD1(id: string): boolean {
  const employees = d1Store.getEmployees();
  const filtered = employees.filter((e) => e.id !== id);
  if (filtered.length === employees.length) return false;

  d1Store.saveEmployees(filtered);
  return true;
}
