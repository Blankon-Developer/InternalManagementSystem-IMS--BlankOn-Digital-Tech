"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Shield,
  UserPlus,
  Search,
  Database,
  Trash2,
  RefreshCw,
  History,
  X,
  Lock,
} from "lucide-react";
import { ImsLayout } from "@/components/ims/ImsLayout";
import {
  d1Store,
  D1Employee,
  preRegisterEmployeeInD1,
  updateEmployeeInD1,
  deleteEmployeeFromD1,
  ROLE_PERMISSIONS,
} from "@/lib/supertokens/d1-auth";
import { HEADING, MONO, BODY } from "@/lib/utils";

export default function EmployeesAccessPage() {
  const [employees, setEmployees] = useState<D1Employee[]>(() => d1Store.getEmployees());
  const [auditLogs, setAuditLogs] = useState(() => d1Store.getAuditLogs());
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"directory" | "logs">("directory");

  // State Formulir Karyawan Baru
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newRole, setNewRole] = useState<"Super Admin" | "Tech Lead" | "Project Manager" | "Senior Engineer">("Senior Engineer");
  const [newDept, setNewDept] = useState("Core Engineering");
  const [newProviders, setNewProviders] = useState("google,github,microsoft,sso");
  const [formError, setFormError] = useState<string | null>(null);

  const refreshData = () => {
    setEmployees([...d1Store.getEmployees()]);
    setAuditLogs([...d1Store.getAuditLogs()]);
  };

  const handlePreRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!newEmail.includes("@")) {
      setFormError("Format alamat surel (email) tidak valid.");
      return;
    }

    const res = preRegisterEmployeeInD1({
      name: newName,
      email: newEmail,
      role: newRole,
      department: newDept,
      allowed_providers: newProviders,
      status: "ACTIVE",
      created_by: "Super Admin (Konsol)",
      avatar_url: `https://avatar.vercel.sh/${newEmail}`,
    });

    if (!res.success) {
      setFormError(res.error || "Gagal menambahkan data akun ke Cloudflare D1.");
      return;
    }

    setNewName("");
    setNewEmail("");
    setShowModal(false);
    refreshData();
  };

  const handleStatusToggle = (emp: D1Employee) => {
    const nextStatus = emp.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE";
    updateEmployeeInD1(emp.id, { status: nextStatus });
    refreshData();
  };

  const handleRoleChange = (empId: string, role: any) => {
    updateEmployeeInD1(empId, { role });
    refreshData();
  };

  const handleDelete = (empId: string, name: string) => {
    if (confirm(`Apakah Anda yakin ingin mencabut seluruh hak akses akun ${name} dari database Cloudflare D1? Karyawan ini tidak akan dapat login lagi.`)) {
      deleteEmployeeFromD1(empId);
      refreshData();
    }
  };

  const filteredEmployees = employees.filter((e) =>
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <ImsLayout>
      <div className="space-y-6" style={BODY}>
        {/* Header Halaman */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-foreground text-background">
                <Database className="w-4 h-4" />
              </span>
              <span
                style={MONO}
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Cloudflare D1 &bull; SuperTokens Pre-Provisioning
              </span>
            </div>
            <h1
              style={HEADING}
              className="text-xl sm:text-2xl font-bold text-foreground mt-1 tracking-tight"
            >
              Pengelolaan Hak Akses &amp; Role Karyawan
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Registrasi mandiri publik dinonaktifkan. Pengelola mendaftarkan akun di sini sebelum karyawan dapat login.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <button
              onClick={refreshData}
              className="p-2.5 rounded-xl bg-card border border-border text-foreground hover:bg-muted transition-colors shadow-sm"
              title="Perbarui Data D1"
              aria-label="Segarkan Data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <button
              onClick={() => setShowModal(true)}
              style={MONO}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-foreground text-background text-xs font-semibold shadow-sm hover:opacity-90 transition-all"
            >
              <UserPlus className="w-4 h-4" />
              <span>+ Daftarkan Karyawan Baru (D1)</span>
            </button>
          </div>
        </div>

        {/* 4 Kartu Metrik Keamanan D1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
            <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
              Akun Terdaftar di D1
            </span>
            <div className="mt-3 flex items-baseline justify-between">
              <span style={HEADING} className="text-2xl font-bold text-foreground">
                {employees.length} Akun
              </span>
              <span style={MONO} className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Tersimpan di D1
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Tabel: employees</p>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
            <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
              Status Akses Aktif
            </span>
            <div className="mt-3 flex items-baseline justify-between">
              <span style={HEADING} className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {employees.filter((e) => e.status === "ACTIVE").length}
              </span>
              <span style={MONO} className="text-xs text-muted-foreground">Diizinkan Login</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">OAuth Handshake Siap</p>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
            <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
              Akun Ditangguhkan
            </span>
            <div className="mt-3 flex items-baseline justify-between">
              <span style={HEADING} className="text-2xl font-bold text-rose-500">
                {employees.filter((e) => e.status === "SUSPENDED").length}
              </span>
              <span style={MONO} className="text-xs font-semibold text-rose-500">Diblokir</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Akses Dinonaktifkan</p>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
            <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
              Percobaan Ilegal Dicegat
            </span>
            <div className="mt-3 flex items-baseline justify-between">
              <span
                style={{ ...HEADING, color: "var(--accent-color)" }}
                className="text-2xl font-bold"
              >
                {auditLogs.filter((l) => l.status === "BLOCKED_UNREGISTERED").length}
              </span>
              <span style={MONO} className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Dicegat 100%
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Hook SuperTokens D1</p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 border-b border-border pb-2">
          <button
            onClick={() => setActiveTab("directory")}
            style={MONO}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "directory"
                ? "bg-foreground text-background shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            Direktori Karyawan &amp; Role D1 ({employees.length})
          </button>
          <button
            onClick={() => setActiveTab("logs")}
            style={MONO}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === "logs"
                ? "bg-foreground text-background shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>Audit Log Autentikasi ({auditLogs.length})</span>
          </button>
        </div>

        {/* TAB 1: DIREKTORI KARYAWAN */}
        {activeTab === "directory" && (
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Cari nama, email, atau role..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-card border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-foreground transition-colors"
                />
              </div>

              <span style={MONO} className="text-xs text-muted-foreground">
                Menampilkan {filteredEmployees.length} dari {employees.length} akun terdaftar
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr
                    style={MONO}
                    className="border-b border-border text-muted-foreground text-[11px] uppercase"
                  >
                    <th className="pb-3 font-semibold">Karyawan</th>
                    <th className="pb-3 font-semibold">Departemen</th>
                    <th className="pb-3 font-semibold">Role yang Diberikan</th>
                    <th className="pb-3 font-semibold">Penyedia OAuth</th>
                    <th className="pb-3 font-semibold">Status Login</th>
                    <th className="pb-3 font-semibold text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredEmployees.map((emp) => (
                    <tr key={emp.id} className="hover:bg-muted/40 transition-colors">
                      <td className="py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="relative w-8 h-8 rounded-full overflow-hidden bg-muted shrink-0 border border-border">
                            {emp.avatar_url ? (
                              <Image src={emp.avatar_url} alt={emp.name} fill className="object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center font-bold text-xs text-foreground">
                                {emp.name[0]}
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-bold text-foreground">{emp.name}</p>
                            <p style={MONO} className="text-[11px] text-muted-foreground">{emp.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 text-foreground/80">
                        {emp.department}
                      </td>
                      <td className="py-3.5">
                        <select
                          value={emp.role}
                          onChange={(e) => handleRoleChange(emp.id, e.target.value)}
                          style={MONO}
                          className="px-2.5 py-1 rounded-lg bg-muted border border-border text-xs font-semibold text-foreground focus:outline-none"
                        >
                          {Object.keys(ROLE_PERMISSIONS).map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td style={MONO} className="py-3.5 text-muted-foreground text-[10px] uppercase">
                        {emp.allowed_providers}
                      </td>
                      <td className="py-3.5">
                        <button
                          onClick={() => handleStatusToggle(emp)}
                          style={MONO}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold border transition-colors ${
                            emp.status === "ACTIVE"
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                              : "bg-rose-500/10 text-rose-500 border-rose-500/20"
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${emp.status === "ACTIVE" ? "bg-emerald-500" : "bg-rose-500"}`} />
                          <span>{emp.status === "ACTIVE" ? "Aktif" : "Ditangguhkan"}</span>
                        </button>
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          onClick={() => handleDelete(emp.id, emp.name)}
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                          title="Hapus akun dari database D1"
                          aria-label="Hapus Akun"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: AUDIT LOGS */}
        {activeTab === "logs" && (
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <div>
              <h2 style={HEADING} className="text-base font-bold text-foreground">
                Jejak Audit Autentikasi SuperTokens &bull; Cloudflare D1
              </h2>
              <p className="text-xs text-muted-foreground">
                Mencatat riwayat login karyawan yang berhasil serta pencegahan registrasi mandiri tanpa izin.
              </p>
            </div>

            <div className="divide-y divide-border">
              {auditLogs.map((log) => (
                <div key={log.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        style={MONO}
                        className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                          log.status === "SUCCESS"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                            : "bg-rose-500/10 text-rose-500 border-rose-500/20"
                        }`}
                      >
                        {log.status === "SUCCESS" ? "BERHASIL" : "DICEGAT"}
                      </span>
                      <span style={MONO} className="font-bold text-foreground">{log.email}</span>
                      <span style={MONO} className="text-[10px] text-muted-foreground uppercase">[{log.provider}]</span>
                    </div>
                    <p className="text-muted-foreground text-[11px]">{log.reason}</p>
                  </div>
                  <div style={MONO} className="text-[11px] text-muted-foreground shrink-0">
                    <span>{log.timestamp}</span> &bull; <span>{log.ip_address}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal Form Daftarkan Karyawan Baru */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-lg rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-2xl space-y-6 text-foreground">
              <div className="flex items-start justify-between">
                <div>
                  <span
                    style={MONO}
                    className="text-xs font-semibold px-2 py-0.5 rounded bg-muted text-foreground border border-border"
                  >
                    PRE-PROVISIONING BARU
                  </span>
                  <h2 style={HEADING} className="text-xl font-bold text-foreground mt-2">
                    Daftarkan Karyawan ke Cloudflare D1
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Karyawan tidak dapat mendaftar sendiri. Daftarkan di sini agar mereka dapat login dengan peran yang telah Anda tentukan.
                  </p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  aria-label="Tutup Formulir"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {formError && (
                <div style={MONO} className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-500">
                  {formError}
                </div>
              )}

              <form onSubmit={handlePreRegister} className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label style={MONO} className="text-foreground font-semibold">Nama Lengkap Karyawan</label>
                  <input
                    type="text"
                    required
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Contoh: Rian Anggara"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                  />
                </div>

                <div className="space-y-1.5">
                  <label style={MONO} className="text-foreground font-semibold">Email Perusahaan / Akun OAuth</label>
                  <input
                    type="email"
                    required
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="rian@blankon.tech"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label style={MONO} className="text-foreground font-semibold">Role / Hak Akses</label>
                    <select
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                    >
                      <option value="Super Admin">Super Admin</option>
                      <option value="Tech Lead">Tech Lead</option>
                      <option value="Project Manager">Project Manager</option>
                      <option value="Senior Engineer">Senior Engineer</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label style={MONO} className="text-foreground font-semibold">Departemen</label>
                    <input
                      type="text"
                      required
                      value={newDept}
                      onChange={(e) => setNewDept(e.target.value)}
                      placeholder="Core Engineering"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label style={MONO} className="text-foreground font-semibold">Penyedia OAuth yang Diizinkan</label>
                  <input
                    type="text"
                    value={newProviders}
                    onChange={(e) => setNewProviders(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
                  />
                  <p className="text-[10px] text-muted-foreground">Pisahkan dengan koma: google, github, microsoft, sso</p>
                </div>

                <div className="pt-4 border-t border-border flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    style={MONO}
                    className="px-4 py-2 rounded-xl text-xs font-medium bg-muted text-foreground border border-border"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    style={MONO}
                    className="px-5 py-2 rounded-xl text-xs font-semibold bg-foreground text-background shadow-sm hover:opacity-90 transition-all"
                  >
                    Simpan ke Database D1
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </ImsLayout>
  );
}
