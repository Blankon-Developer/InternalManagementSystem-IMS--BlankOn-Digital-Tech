"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Users2,
  Mail,
  Clock,
  Sparkles,
  CheckCircle2,
  Briefcase,
} from "lucide-react";
import { ImsLayout } from "@/components/ims/ImsLayout";
import { IMS_TEAM, InternalTeamMember } from "@/lib/ims-data";
import { HEADING, MONO, BODY } from "@/lib/utils";

// Pemetaan departemen ke Bahasa Indonesia
const DEPT_LABELS: Record<string, string> = {
  ALL: "Semua Departemen",
  Executive: "Pimpinan Eksekutif",
  "Core Engineering": "Rekayasa Inti",
  "Mobile & Frontend": "Mobile & Antarmuka",
  "AI & Web3": "AI & Web3",
  "Cloud & DevOps": "Cloud & Infrastruktur",
};

// Pemetaan status ketersediaan ke Bahasa Indonesia
const AVAILABILITY_MAP: Record<string, { label: string; className: string }> = {
  Available: {
    label: "Tersedia",
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  },
  Busy: {
    label: "Fokus Sprint",
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  "In Review": {
    label: "Peninjauan Kode",
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  },
  Leave: {
    label: "Cuti Kerja",
    className: "bg-zinc-500/10 text-zinc-500 border-zinc-500/20",
  },
};

export default function TeamPage() {
  const [selectedDept, setSelectedDept] = useState("ALL");

  const filteredTeam =
    selectedDept === "ALL"
      ? IMS_TEAM
      : IMS_TEAM.filter((m) => m.department === selectedDept);

  return (
    <ImsLayout>
      <div className="space-y-6" style={BODY}>
        {/* Header Halaman */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-foreground text-background">
                <Users2 className="w-4 h-4" />
              </span>
              <span
                style={MONO}
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Sumber Daya Manusia & Rekayasa
              </span>
            </div>
            <h1
              style={HEADING}
              className="text-xl sm:text-2xl font-bold text-foreground mt-1 tracking-tight"
            >
              Kapasitas Tim & Perencanaan Sprint
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Direktori talenta engineering internal BlankOn Digital Tech, spesialisasi keahlian teknis, dan beban kerja sprint mingguan.
            </p>
          </div>

          {/* Filter Tab Departemen */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-muted border border-border text-xs self-start sm:self-auto overflow-x-auto max-w-full">
            {["ALL", "Executive", "Core Engineering", "Mobile & Frontend", "AI & Web3", "Cloud & DevOps"].map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  selectedDept === dept
                    ? "bg-foreground text-background font-semibold shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {DEPT_LABELS[dept] || dept}
              </button>
            ))}
          </div>
        </div>

        {/* Ringkasan Metrik Singkat */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-card border border-border shadow-sm flex items-center justify-between">
            <div>
              <span style={MONO} className="text-xs text-muted-foreground uppercase">Total Talenta</span>
              <p style={HEADING} className="text-xl font-bold text-foreground mt-0.5">{IMS_TEAM.length} Insinyur</p>
            </div>
            <span
              style={{ ...MONO, backgroundColor: "var(--muted)", color: "var(--accent-color)" }}
              className="text-xs font-semibold px-2 py-0.5 rounded"
            >
              100% Aktif
            </span>
          </div>

          <div className="p-4 rounded-xl bg-card border border-border shadow-sm flex items-center justify-between">
            <div>
              <span style={MONO} className="text-xs text-muted-foreground uppercase">Kapasitas Tersedia</span>
              <p style={HEADING} className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                {IMS_TEAM.filter((m) => m.availability === "Available").length} Anggota
              </p>
            </div>
            <span style={MONO} className="text-xs text-muted-foreground">Siap Alokasi</span>
          </div>

          <div className="p-4 rounded-xl bg-card border border-border shadow-sm flex items-center justify-between">
            <div>
              <span style={MONO} className="text-xs text-muted-foreground uppercase">Beban Kerja Kolektif</span>
              <p style={HEADING} className="text-xl font-bold text-foreground mt-0.5">238 Jam / Minggu</p>
            </div>
            <span style={MONO} className="text-xs text-muted-foreground">Sprint W42</span>
          </div>
        </div>

        {/* Grid Kartu Profil Tim */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTeam.map((member) => {
            const avail = AVAILABILITY_MAP[member.availability] || {
              label: member.availability,
              className: "bg-muted text-muted-foreground border-border",
            };

            return (
              <div
                key={member.id}
                className="p-6 rounded-2xl bg-card border border-border shadow-sm hover:border-foreground/30 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      style={MONO}
                      className="text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground font-semibold"
                    >
                      {DEPT_LABELS[member.department] || member.department}
                    </span>
                    <span
                      style={MONO}
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${avail.className}`}
                    >
                      ● {avail.label}
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-muted shrink-0 border border-border">
                      <Image
                        src={member.avatar}
                        alt={member.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-sm text-foreground truncate">
                        {member.name}
                      </h3>
                      <p className="text-xs text-muted-foreground truncate font-medium">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  {/* Email Perusahaan */}
                  <div
                    style={MONO}
                    className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/40 p-2 rounded-lg border border-border/60"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--accent-color)" }} />
                    <span className="truncate">{member.email}</span>
                  </div>

                  {/* Keahlian Utama (Core Skills) */}
                  <div className="space-y-1.5 pt-1">
                    <span style={MONO} className="text-[10px] text-muted-foreground uppercase tracking-wide">
                      Keahlian Utama:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {member.skills.map((skill) => (
                        <span
                          key={skill}
                          style={MONO}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-muted text-foreground border border-border"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Beban Kerja Sprint */}
                <div
                  style={MONO}
                  className="pt-4 mt-5 border-t border-border flex items-center justify-between text-xs"
                >
                  <span className="text-muted-foreground">
                    Tugas Aktif: <strong className="text-foreground">{member.activeTasks}</strong>
                  </span>
                  <span className="font-bold text-foreground">
                    {member.hoursThisWeek} Jam / Minggu
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ImsLayout>
  );
}
