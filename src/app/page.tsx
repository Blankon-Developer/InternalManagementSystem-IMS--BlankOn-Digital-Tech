"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FolderGit2,
  Users2,
  Server,
  TrendingUp,
  ArrowUpRight,
  Clock,
  Layers,
  Sparkles,
  Globe2,
} from "lucide-react";
import { ImsLayout } from "@/components/ims/ImsLayout";
import { useAuth } from "@/lib/auth-context";
import {
  IMS_PROJECTS,
  IMS_TEAM,
  IMS_ACTIVITIES,
} from "@/lib/ims-data";
import { MONO, HEADING, DISPLAY, BODY } from "@/lib/utils";

// Pemetaan status projek ke Bahasa Indonesia
const STATUS_LABELS: Record<string, string> = {
  "In Discovery": "Eksplorasi Awal",
  "Development": "Pengembangan",
  "Code Review": "Peninjauan Kode",
  "Staging QA": "Uji Kualitas (QA)",
  "Deployed": "Telah Diluncurkan",
};

// Pemetaan ketersediaan tim ke Bahasa Indonesia
const AVAILABILITY_LABELS: Record<string, { text: string; className: string }> = {
  Available: {
    text: "Tersedia",
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  },
  Busy: {
    text: "Fokus Sprint",
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  "In Review": {
    text: "Peninjauan",
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  },
  Leave: {
    text: "Cuti",
    className: "bg-zinc-500/10 text-zinc-500 border-zinc-500/20",
  },
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [filterCategory, setFilterCategory] = useState<string>("ALL");

  const filteredProjects =
    filterCategory === "ALL"
      ? IMS_PROJECTS
      : IMS_PROJECTS.filter((p) => p.category.includes(filterCategory));

  return (
    <ImsLayout>
      <div className="space-y-8" style={BODY}>
        {/* Banner Selamat Datang Futuristik & Bersih */}
        <div className="relative overflow-hidden rounded-2xl p-6 sm:p-8 bg-card border border-border shadow-sm text-foreground transition-colors duration-200">
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={MONO}
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-muted text-foreground border border-border"
                >
                  <Sparkles
                    className="w-3 h-3"
                    style={{ color: "var(--accent-color)" }}
                  />
                  <span>BLANKON DIGITAL TECH // IMS v1.0</span>
                </span>
                <span className="text-muted-foreground text-xs font-mono">•</span>
                <span style={MONO} className="text-xs text-muted-foreground">
                  Sprint W42-2026
                </span>
                <span className="text-muted-foreground text-xs font-mono">•</span>
                <span style={{ ...MONO, color: "var(--accent-color)" }} className="text-xs font-semibold">
                  &quot;We Together, Deploy The Future&quot;
                </span>
              </div>

              <h1
                style={HEADING}
                className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
              >
                Selamat Datang, {user?.name || "Tim BlankOn"}
              </h1>

              <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                Pusat kendali dan orkestrasi internal terpadu BlankOn Digital Tech. Memantau progres engineering sprint, alokasi kapasitas tim, dan status routing dual-repo edge gateway secara langsung.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/projects"
                style={MONO}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-foreground text-background text-xs font-semibold shadow-sm hover:opacity-90 transition-all hover:scale-[1.01] active:scale-[0.99]"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>Buka Pemantau Projek</span>
              </Link>
              <Link
                href="/infrastructure"
                style={MONO}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground text-xs font-semibold border border-border transition-all"
              >
                <Server
                  className="w-4 h-4"
                  style={{ color: "var(--accent-color)" }}
                />
                <span>Ruang Kontrol Edge</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Kartu Statistik KPI Operasional */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Kartu 1: Sprint Aktif */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm hover:border-foreground/30 transition-all group">
            <div className="flex items-center justify-between">
              <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
                Sprint Aktif
              </span>
              <div className="p-2 rounded-xl bg-muted text-foreground group-hover:scale-105 transition-transform">
                <FolderGit2 className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span style={HEADING} className="text-2xl font-bold text-foreground">
                5 Projek
              </span>
              <span style={MONO} className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                +2 Bulan Ini
              </span>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              4 Tepat Waktu, 1 Peninjauan
            </p>
          </div>

          {/* Kartu 2: Tim Insinyur */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm hover:border-foreground/30 transition-all group">
            <div className="flex items-center justify-between">
              <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
                Tim Insinyur
              </span>
              <div className="p-2 rounded-xl bg-muted text-foreground group-hover:scale-105 transition-transform">
                <Users2 className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span style={HEADING} className="text-2xl font-bold text-foreground">
                7 Insinyur
              </span>
              <span style={MONO} className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                100% Daring
              </span>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Total 234 jam kerja tercatat
            </p>
          </div>

          {/* Kartu 3: Kesehatan Gerbang Edge */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm hover:border-foreground/30 transition-all group">
            <div className="flex items-center justify-between">
              <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
                Kesehatan Edge
              </span>
              <div className="p-2 rounded-xl bg-muted text-foreground group-hover:scale-105 transition-transform">
                <Globe2 className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span style={HEADING} className="text-2xl font-bold text-foreground">
                100.0%
              </span>
              <span
                style={{ ...MONO, color: "var(--accent-color)" }}
                className="text-xs font-semibold"
              >
                11ms Latensi
              </span>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              Otorisasi Zero Trust Aktif
            </p>
          </div>

          {/* Kartu 4: Pipeline Kontrak */}
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm hover:border-foreground/30 transition-all group">
            <div className="flex items-center justify-between">
              <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
                Pipeline Kontrak
              </span>
              <div className="p-2 rounded-xl bg-muted text-foreground group-hover:scale-105 transition-transform">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span style={HEADING} className="text-2xl font-bold text-foreground">
                Rp 975 Jt
              </span>
              <span style={MONO} className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                +18.4%
              </span>
            </div>
            <p className="mt-1.5 text-xs text-muted-foreground">
              4 Klien Korporat Aktif
            </p>
          </div>
        </div>

        {/* Panel Arsitektur Dual-Repo pada 1 Domain */}
        <div className="p-6 sm:p-7 rounded-2xl bg-card border border-border shadow-sm text-foreground transition-colors duration-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-border">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="p-1.5 rounded-lg bg-foreground text-background">
                  <Layers className="w-4 h-4" />
                </span>
                <h2 style={HEADING} className="text-base sm:text-lg font-bold text-foreground">
                  Status Arsitektur Dual-Repo pada 1 Domain: www.blankon.tech
                </h2>
              </div>
              <p className="text-xs text-muted-foreground max-w-xl">
                Arsitektur Edge Reverse Proxy Cloudflare memetakan 2 repositori terpisah ke satu domain yang sama dengan proteksi sebelum aplikasi dimuat.
              </p>
            </div>
            <Link
              href="/architecture"
              style={{ ...MONO, color: "var(--accent-color)" }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
            >
              <span>Lihat Detail Konfigurasi & Blueprint</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Repo 1: Pengguna Publik */}
            <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span style={MONO} className="text-xs font-bold text-foreground">
                    REPO 1: PENGGUNA PUBLIK (WEB PROFIL)
                  </span>
                </div>
                <span style={MONO} className="text-[10px] px-2 py-0.5 rounded bg-card border border-border text-muted-foreground">
                  Cloudflare Pages
                </span>
              </div>
              <div style={MONO} className="space-y-1.5 text-xs">
                <p className="text-muted-foreground">
                  Jalur Target: <span className="font-semibold text-foreground">www.blankon.tech/</span>
                </p>
                <p className="text-muted-foreground">
                  Asal Server: <span className="text-emerald-600 dark:text-emerald-400">blankon-public.pages.dev</span>
                </p>
                <p className="text-muted-foreground">
                  Awalan Aset: <span className="text-foreground">/_next/static/*</span>
                </p>
                <p className="text-muted-foreground">
                  Akses Pengguna: <span className="text-emerald-600 dark:text-emerald-400 font-medium">Terbuka (Tanpa Autentikasi)</span>
                </p>
              </div>
            </div>

            {/* Repo 2: Internal IMS */}
            <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: "var(--accent-color)" }}
                  />
                  <span style={MONO} className="text-xs font-bold text-foreground">
                    REPO 2: IMS INTERNAL (REPOSITORI INI)
                  </span>
                </div>
                <span
                  style={{ ...MONO, color: "var(--accent-color)" }}
                  className="text-[10px] px-2 py-0.5 rounded bg-card border border-border font-semibold"
                >
                  Cloudflare Pages
                </span>
              </div>
              <div style={MONO} className="space-y-1.5 text-xs">
                <p className="text-muted-foreground">
                  Jalur Target: <span className="font-semibold text-foreground">www.blankon.tech/internal/*</span>
                </p>
                <p className="text-muted-foreground">
                  Asal Server: <span className="text-emerald-600 dark:text-emerald-400">blankon-ims.pages.dev</span>
                </p>
                <p className="text-muted-foreground">
                  Awalan Aset: <span className="text-foreground">/internal/_next/static/*</span>
                </p>
                <p className="text-muted-foreground">
                  Akses Pengguna: <span className="font-semibold" style={{ color: "var(--accent-color)" }}>🔒 Terlindungi Guard Zero Trust</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Daftar Projek Internal & Pengiriman Klien */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 style={HEADING} className="text-lg font-bold text-foreground">
                Daftar Projek Internal & Pengiriman Klien
              </h2>
              <p className="text-xs text-muted-foreground">
                Pemantauan langsung progres pengembangan, alokasi anggaran, dan capaian sprint.
              </p>
            </div>

            {/* Tombol Filter Kategori */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-muted border border-border text-xs">
              {[
                { key: "ALL", label: "Semua" },
                { key: "Mobile App", label: "Mobile App" },
                { key: "Web & Cloud", label: "Web & Cloud" },
                { key: "Blockchain", label: "Blockchain" },
                { key: "AI", label: "AI & Integrasi" },
              ].map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setFilterCategory(cat.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    filterCategory === cat.key
                      ? "bg-foreground text-background font-semibold shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Kartu Projek */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group p-5 rounded-2xl bg-card border border-border shadow-sm hover:border-foreground/30 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      style={MONO}
                      className="text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground font-semibold"
                    >
                      {project.code}
                    </span>
                    <span
                      style={MONO}
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        project.health === "On Track"
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                          : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                      }`}
                    >
                      {STATUS_LABELS[project.status] || project.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm text-foreground group-hover:opacity-80 transition-opacity">
                      {project.name}
                    </h3>
                    <p className="text-xs text-muted-foreground font-medium mt-0.5">
                      Klien: {project.client}
                    </p>
                  </div>

                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Bilah Progres Sprint */}
                  <div className="space-y-1.5 pt-2">
                    <div className="flex items-center justify-between text-[11px]" style={MONO}>
                      <span className="text-muted-foreground">Kemajuan Milestone</span>
                      <span className="font-semibold text-foreground">{project.progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${project.progress}%`,
                          backgroundColor: "var(--accent-color)",
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-border flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-muted-foreground" style={MONO}>
                    <Clock className="w-3.5 h-3.5" />
                    <span className="text-[11px]">{project.deadline}</span>
                  </div>
                  <span
                    style={MONO}
                    className="font-bold text-foreground text-xs"
                  >
                    {project.budget}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dua Kolom Bawah: Alokasi Tim & Jejak Audit */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Alokasi Tim Insinyur */}
          <div className="lg:col-span-2 p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 style={HEADING} className="text-base font-bold text-foreground">
                  Kapasitas & Alokasi Tim Insinyur
                </h3>
                <p className="text-xs text-muted-foreground">
                  Beban kerja sprint dan ketersediaan rekan tim BlankOn.
                </p>
              </div>
              <Link
                href="/team"
                style={{ ...MONO, color: "var(--accent-color)" }}
                className="text-xs font-semibold hover:underline"
              >
                Lihat Semua Anggota &rarr;
              </Link>
            </div>

            <div className="divide-y divide-border">
              {IMS_TEAM.slice(0, 4).map((member) => {
                const availability = AVAILABILITY_LABELS[member.availability] || {
                  text: member.availability,
                  className: "bg-muted text-muted-foreground border-border",
                };

                return (
                  <div key={member.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative w-9 h-9 rounded-full overflow-hidden bg-muted shrink-0 border border-border">
                        <Image
                          src={member.avatar}
                          alt={member.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-foreground truncate">
                          {member.name}
                        </p>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span
                        style={MONO}
                        className="hidden sm:inline-block text-[11px] text-muted-foreground"
                      >
                        {member.activeTasks} tugas ({member.hoursThisWeek} jam)
                      </span>
                      <span
                        style={MONO}
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${availability.className}`}
                      >
                        {availability.text}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Jejak Audit & Aktivitas Sistem */}
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <div>
              <h3 style={HEADING} className="text-base font-bold text-foreground">
                Jejak Audit & Aktivitas
              </h3>
              <p className="text-xs text-muted-foreground">
                Log sistem Cloudflare, Git, & Operasional.
              </p>
            </div>

            <div className="space-y-3">
              {IMS_ACTIVITIES.map((act) => (
                <div
                  key={act.id}
                  className="p-3 rounded-xl bg-muted/40 border border-border space-y-1"
                >
                  <div className="flex items-center justify-between text-[10px]" style={MONO}>
                    <span className="font-bold text-foreground">{act.user}</span>
                    <span className="text-muted-foreground">{act.timestamp}</span>
                  </div>
                  <p className="text-xs text-foreground/90 leading-snug">
                    {act.action}
                  </p>
                  <p
                    style={{ ...MONO, color: "var(--accent-color)" }}
                    className="text-[10px] font-semibold"
                  >
                    &gt; {act.target}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ImsLayout>
  );
}
