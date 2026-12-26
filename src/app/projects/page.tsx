"use client";

import React, { useState } from "react";
import {
  FolderGit2,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  UserCheck,
  X,
  Briefcase,
  Layers,
} from "lucide-react";
import { ImsLayout } from "@/components/ims/ImsLayout";
import { IMS_PROJECTS, Project } from "@/lib/ims-data";
import { HEADING, MONO, BODY } from "@/lib/utils";

// Pemetaan status projek ke Bahasa Indonesia
const STATUS_OPTIONS = [
  { key: "ALL", label: "Semua Status" },
  { key: "Development", label: "Pengembangan" },
  { key: "Code Review", label: "Peninjauan Kode" },
  { key: "Staging QA", label: "Uji Kualitas (QA)" },
  { key: "Deployed", label: "Telah Diluncurkan" },
];

const STATUS_BADGES: Record<string, { label: string; className: string }> = {
  Development: {
    label: "Pengembangan",
    className: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  },
  "Code Review": {
    label: "Peninjauan Kode",
    className: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  "Staging QA": {
    label: "Uji Kualitas (QA)",
    className: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  },
  Deployed: {
    label: "Telah Diluncurkan",
    className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  },
};

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = IMS_PROJECTS.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.techStack.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === "ALL" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <ImsLayout>
      <div className="space-y-6" style={BODY}>
        {/* Header Halaman */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-foreground text-background">
                <FolderGit2 className="w-4 h-4" />
              </span>
              <span
                style={MONO}
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Portofolio Pengiriman Klien
              </span>
            </div>
            <h1
              style={HEADING}
              className="text-xl sm:text-2xl font-bold text-foreground mt-1 tracking-tight"
            >
              Manajemen Projek &amp; Sprint Delivery
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Kelola seluruh delivery projek software house, alokasi anggaran, dan timeline milestone.
            </p>
          </div>

          <button
            onClick={() => alert("Formulir pendaftaran projek baru siap dihubungkan dengan API internal.")}
            style={MONO}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-foreground text-background text-xs font-semibold shadow-sm hover:opacity-90 transition-all self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>+ Buat Projek Baru</span>
          </button>
        </div>

        {/* Baris Pencarian & Filter Status */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Cari nama projek, klien, atau teknologi..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-foreground transition-colors"
            />
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-muted border border-border text-xs overflow-x-auto pb-1 md:pb-1">
            {STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                onClick={() => setStatusFilter(opt.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  statusFilter === opt.key
                    ? "bg-foreground text-background font-semibold shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Projek */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filtered.map((proj) => {
            const badge = STATUS_BADGES[proj.status] || {
              label: proj.status,
              className: "bg-muted text-muted-foreground border-border",
            };

            return (
              <div
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className="group p-6 rounded-2xl bg-card border border-border shadow-sm hover:border-foreground/30 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        style={MONO}
                        className="text-[11px] font-bold px-2 py-0.5 rounded bg-muted text-foreground border border-border"
                      >
                        {proj.code}
                      </span>
                      <span className="text-xs text-muted-foreground font-mono">•</span>
                      <span style={MONO} className="text-xs text-muted-foreground">
                        {proj.category}
                      </span>
                    </div>
                    <span
                      style={MONO}
                      className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                  </div>

                  <div>
                    <h2
                      style={HEADING}
                      className="text-base font-bold text-foreground group-hover:opacity-80 transition-opacity"
                    >
                      {proj.name}
                    </h2>
                    <p className="text-xs text-muted-foreground mt-1 font-medium">
                      Klien: <span className="text-foreground font-semibold">{proj.client}</span>
                    </p>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                    {proj.description}
                  </p>

                  {/* Tag Tumpukan Teknologi */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.techStack.map((tech) => (
                      <span
                        key={tech}
                        style={MONO}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-muted text-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Bilah Kemajuan Pengiriman */}
                  <div className="space-y-1.5 pt-2">
                    <div className="flex items-center justify-between text-xs" style={MONO}>
                      <span className="text-muted-foreground">Kecepatan Pengiriman</span>
                      <span className="font-bold text-foreground">{proj.progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${proj.progress}%`,
                          backgroundColor: "var(--accent-color)",
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Bagian Bawah Kartu */}
                <div
                  style={MONO}
                  className="pt-5 mt-5 border-t border-border flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <UserCheck className="w-3.5 h-3.5 text-foreground" />
                    <span>Pimpinan: {proj.lead}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-foreground text-xs">{proj.budget}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Detail Projek */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-xl rounded-2xl bg-card border border-border p-6 sm:p-8 shadow-2xl space-y-6 text-foreground">
              <div className="flex items-start justify-between">
                <div>
                  <span
                    style={MONO}
                    className="text-xs px-2 py-0.5 rounded bg-muted text-foreground border border-border font-semibold"
                  >
                    {selectedProject.code}
                  </span>
                  <h2 style={HEADING} className="text-xl font-bold text-foreground mt-2">
                    {selectedProject.name}
                  </h2>
                  <p className="text-xs text-muted-foreground font-medium mt-0.5">
                    Klien: {selectedProject.client}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  aria-label="Tutup Detail"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4 text-xs">
                <p className="text-muted-foreground leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-muted/50 border border-border">
                    <span style={MONO} className="text-[10px] text-muted-foreground uppercase">
                      Total Anggaran Projek
                    </span>
                    <p style={MONO} className="font-bold text-sm text-foreground mt-0.5">
                      {selectedProject.budget}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-muted/50 border border-border">
                    <span style={MONO} className="text-[10px] text-muted-foreground uppercase">
                      Target Peluncuran
                    </span>
                    <p style={MONO} className="font-bold text-sm text-foreground mt-0.5">
                      {selectedProject.deadline}
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <span style={MONO} className="text-[11px] text-muted-foreground uppercase">
                    Insinyur yang Ditugaskan:
                  </span>
                  <div className="flex flex-wrap gap-2 mt-1.5">
                    {selectedProject.team.map((t) => (
                      <span
                        key={t}
                        style={MONO}
                        className="px-2.5 py-1 rounded-lg bg-muted text-foreground text-xs font-medium border border-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex justify-end">
                <button
                  onClick={() => setSelectedProject(null)}
                  style={MONO}
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-foreground text-background hover:opacity-90 transition-opacity"
                >
                  Tutup Jendela
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ImsLayout>
  );
}
