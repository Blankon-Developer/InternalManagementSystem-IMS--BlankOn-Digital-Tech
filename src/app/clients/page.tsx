"use client";

import React from "react";
import {
  Building2,
  Mail,
  FileCheck2,
  Shield,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";
import { ImsLayout } from "@/components/ims/ImsLayout";
import { IMS_CLIENTS } from "@/lib/ims-data";
import { HEADING, MONO, BODY } from "@/lib/utils";

export default function ClientsPage() {
  return (
    <ImsLayout>
      <div className="space-y-6" style={BODY}>
        {/* Header Halaman */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-foreground text-background">
                <Building2 className="w-4 h-4" />
              </span>
              <span
                style={MONO}
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Relasi Bisnis &amp; Korporat
              </span>
            </div>
            <h1
              style={HEADING}
              className="text-xl sm:text-2xl font-bold text-foreground mt-1 tracking-tight"
            >
              Akun Klien &amp; Kontrak Korporat
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Direktori klien bisnis BlankOn Digital Tech, status perjanjian SLA (Service Level Agreement), dan nilai kontrak aktif.
            </p>
          </div>
        </div>

        {/* Ringkasan Metrik Klien */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-card border border-border shadow-sm flex items-center justify-between">
            <div>
              <span style={MONO} className="text-xs text-muted-foreground uppercase">Klien Aktif</span>
              <p style={HEADING} className="text-xl font-bold text-foreground mt-0.5">{IMS_CLIENTS.length} Korporat</p>
            </div>
            <span
              style={{ ...MONO, backgroundColor: "var(--muted)", color: "var(--accent-color)" }}
              className="text-xs font-semibold px-2 py-0.5 rounded"
            >
              100% Retensi
            </span>
          </div>

          <div className="p-4 rounded-xl bg-card border border-border shadow-sm flex items-center justify-between">
            <div>
              <span style={MONO} className="text-xs text-muted-foreground uppercase">Total Kontrak Berjalan</span>
              <p style={HEADING} className="text-xl font-bold text-foreground mt-0.5">6 Kontrak Projek</p>
            </div>
            <span style={MONO} className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">Tepat Waktu</span>
          </div>

          <div className="p-4 rounded-xl bg-card border border-border shadow-sm flex items-center justify-between">
            <div>
              <span style={MONO} className="text-xs text-muted-foreground uppercase">Nilai Akumulasi</span>
              <p style={HEADING} className="text-xl font-bold text-foreground mt-0.5">Rp 975 Jt+</p>
            </div>
            <span style={MONO} className="text-xs text-muted-foreground">Tahun 2026</span>
          </div>
        </div>

        {/* Grid Kartu Klien */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {IMS_CLIENTS.map((client) => (
            <div
              key={client.id}
              className="p-6 rounded-2xl bg-card border border-border shadow-sm hover:border-foreground/30 transition-all space-y-4"
            >
              <div className="flex items-center justify-between">
                <span
                  style={MONO}
                  className="text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground font-semibold"
                >
                  {client.id}
                </span>
                <span
                  style={MONO}
                  className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                >
                  ● {client.status === "Active" ? "Aktif" : client.status}
                </span>
              </div>

              <div>
                <h3 style={HEADING} className="text-base font-bold text-foreground">
                  {client.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Penanggung Jawab (PIC): <span className="text-foreground font-semibold">{client.contactPerson}</span>
                </p>
              </div>

              <div
                style={MONO}
                className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/40 p-2.5 rounded-xl border border-border/60"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--accent-color)" }} />
                <span className="truncate">{client.email}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-muted/50 border border-border">
                  <span style={MONO} className="text-[10px] text-muted-foreground uppercase">
                    Tingkat Layanan SLA
                  </span>
                  <p style={MONO} className="font-semibold text-xs text-foreground mt-1">
                    {client.slaTier}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-muted/50 border border-border">
                  <span style={MONO} className="text-[10px] text-muted-foreground uppercase">
                    Kontrak Berjalan
                  </span>
                  <p style={MONO} className="font-semibold text-xs text-foreground mt-1">
                    {client.activeContracts} Projek Aktif
                  </p>
                </div>
              </div>

              <div
                style={MONO}
                className="pt-4 border-t border-border flex items-center justify-between text-xs"
              >
                <span className="text-muted-foreground">Nilai Portofolio:</span>
                <span className="font-bold text-sm text-foreground">
                  {client.totalValue}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ImsLayout>
  );
}
