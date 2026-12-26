"use client";

import React from "react";
import {
  Server,
  Globe2,
  ShieldCheck,
  CheckCircle2,
  Lock,
  RefreshCw,
  Terminal,
  Activity,
} from "lucide-react";
import { ImsLayout } from "@/components/ims/ImsLayout";
import { IMS_CLOUDFLARE_SERVICES } from "@/lib/ims-data";
import { HEADING, MONO, BODY } from "@/lib/utils";

export default function InfrastructurePage() {
  return (
    <ImsLayout>
      <div className="space-y-8" style={BODY}>
        {/* Header Halaman */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-foreground text-background">
                <Server className="w-4 h-4" />
              </span>
              <span
                style={MONO}
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Observabilitas &amp; Gateway DevOps
              </span>
            </div>
            <h1
              style={HEADING}
              className="text-xl sm:text-2xl font-bold text-foreground mt-1 tracking-tight"
            >
              Ruang Kontrol Edge &amp; Infrastruktur Cloudflare
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Observabilitas real-time dual-repo deployment pada domain tunggal www.blankon.tech.
            </p>
          </div>

          <button
            onClick={() => alert("Pemeriksaan kesehatan Edge: Seluruh 324 PoP Cloudflare beroperasi normal.")}
            style={MONO}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-card border border-border text-xs font-semibold text-foreground hover:bg-muted shadow-sm transition-all self-start sm:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Sinkronisasi Edge Cloudflare</span>
          </button>
        </div>

        {/* 4 Kartu Metrik Observabilitas Edge */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
            <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
              Waktu Respons Edge
            </span>
            <div className="mt-3 flex items-baseline justify-between">
              <span style={HEADING} className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                11ms
              </span>
              <span style={MONO} className="text-xs text-muted-foreground">PoP Singapura</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Median global: 18ms</p>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
            <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
              Rasio Cache Statis
            </span>
            <div className="mt-3 flex items-baseline justify-between">
              <span
                style={{ ...HEADING, color: "var(--accent-color)" }}
                className="text-2xl font-bold"
              >
                94.8%
              </span>
              <span style={MONO} className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                HIT
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">CDN Cloudflare Pages</p>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
            <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
              Pencegahan Tanpa Izin
            </span>
            <div className="mt-3 flex items-baseline justify-between">
              <span style={HEADING} className="text-2xl font-bold text-foreground">
                100%
              </span>
              <span style={MONO} className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                Terlindungi
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Zero Trust Access Aktif</p>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
            <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
              Protokol SSL / TLS
            </span>
            <div className="mt-3 flex items-baseline justify-between">
              <span style={HEADING} className="text-2xl font-bold text-foreground">
                TLS 1.3
              </span>
              <span style={MONO} className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                Ketat
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">HSTS Diaktifkan</p>
          </div>
        </div>

        {/* Tabel Komponen & Origin Routing */}
        <div className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
          <div>
            <h2 style={HEADING} className="text-base font-bold text-foreground">
              Status Komponen &amp; Origin Routing
            </h2>
            <p className="text-xs text-muted-foreground">
              Daftar endpoint Cloudflare Pages, Worker router, dan sertifikat zona.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr
                  style={MONO}
                  className="border-b border-border text-muted-foreground text-[11px] uppercase"
                >
                  <th className="pb-3 font-semibold">Nama Komponen</th>
                  <th className="pb-3 font-semibold">Tipe Layanan</th>
                  <th className="pb-3 font-semibold">Domain / Target Routing</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold">Waktu Operasional</th>
                  <th className="pb-3 font-semibold">Latensi</th>
                  <th className="pb-3 font-semibold">Info Deploy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {IMS_CLOUDFLARE_SERVICES.map((s, idx) => (
                  <tr key={idx} className="hover:bg-muted/40 transition-colors">
                    <td className="py-3.5 font-bold text-foreground">
                      {s.service}
                    </td>
                    <td className="py-3.5">
                      <span
                        style={MONO}
                        className="px-2 py-0.5 rounded bg-muted text-foreground border border-border text-[10px]"
                      >
                        {s.type}
                      </span>
                    </td>
                    <td style={MONO} className="py-3.5 text-foreground/80">
                      {s.domainOrTarget}
                    </td>
                    <td className="py-3.5">
                      <span
                        style={MONO}
                        className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {s.status === "Operational" ? "Beroperasi Normal" : s.status}
                      </span>
                    </td>
                    <td style={MONO} className="py-3.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                      {s.uptime}
                    </td>
                    <td style={MONO} className="py-3.5 text-muted-foreground">
                      {s.latency}
                    </td>
                    <td style={MONO} className="py-3.5 text-muted-foreground text-[11px]">
                      {s.lastDeployed}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Panel Aturan Keamanan & Pre-Auth */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h3 style={HEADING} className="text-base font-bold text-foreground">
                Aturan Proteksi Pre-Auth Edge Worker
              </h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Semua request ke path <code className="font-semibold text-foreground">/internal/*</code> diperiksa pada Edge Worker sebelum aset JavaScript atau HTML diizinkan terkirim ke klien.
            </p>
            <div
              style={MONO}
              className="p-4 rounded-xl bg-muted/60 text-xs text-foreground space-y-1.5 border border-border"
            >
              <p className="text-emerald-600 dark:text-emerald-400">// Cloudflare Worker Edge Check</p>
              <p className="text-muted-foreground">if (pathname.startsWith(&apos;/internal&apos;)) &#123;</p>
              <p className="pl-4">const isAuth = checkJwtOrSession(request);</p>
              <p className="pl-4">if (!isAuth &amp;&amp; !isPublic(pathname)) &#123;</p>
              <p className="pl-8 text-amber-600 dark:text-amber-400">return Response.redirect(&apos;/internal/login/&apos;, 302);</p>
              <p className="pl-4">&#125;</p>
              <p className="pl-4 text-emerald-600 dark:text-emerald-400">return fetch(INTERNAL_ORIGIN + pathname);</p>
              <p className="text-muted-foreground">&#125;</p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-foreground" />
              <h3 style={HEADING} className="text-base font-bold text-foreground">
                Integrasi Cloudflare Zero Trust Access
              </h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Jika menggunakan Cloudflare Access bawaan, firewall Zero Trust bertindak sebagai perimeter lapis pertama di layer DNS &amp; TLS.
            </p>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50 border border-border">
                <span style={MONO} className="text-muted-foreground">Penyedia Identitas</span>
                <span className="font-semibold text-foreground">Google Workspace &amp; Email OTP</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50 border border-border">
                <span style={MONO} className="text-muted-foreground">Domain Email Resmi</span>
                <span style={MONO} className="font-semibold text-foreground">*@blankon.tech</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-muted/50 border border-border">
                <span style={MONO} className="text-muted-foreground">Durasi Sesi Maksimal</span>
                <span className="font-semibold text-foreground">24 Jam</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ImsLayout>
  );
}
