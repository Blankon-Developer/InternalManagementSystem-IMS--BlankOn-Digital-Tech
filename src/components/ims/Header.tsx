"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Bell,
  Shield,
  ExternalLink,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { MONO, HEADING, BODY } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [showNotification, setShowNotification] = useState(false);

  // Judul halaman berbasis rute dalam Bahasa Indonesia
  const getPageTitle = () => {
    if (pathname === "/" || pathname === "") return "Ikhtisar Operasional IMS";
    if (pathname.startsWith("/projects")) return "Manajemen Projek & Sprint";
    if (pathname.startsWith("/team")) return "Alokasi Tim & Kapasitas Insinyur";
    if (pathname.startsWith("/employees")) return "Kelola Karyawan & Hak Akses D1";
    if (pathname.startsWith("/clients")) return "Klien Korporat & Kontrak";
    if (pathname.startsWith("/promotions")) return "Kampanye Email Promosi & Penawaran Layanan";
    if (pathname.startsWith("/infrastructure")) return "Infrastruktur Edge & Gerbang Layanan";
    if (pathname.startsWith("/architecture")) return "Arsitektur Dual-Repo Cloudflare";
    return "Sistem Manajemen Internal";
  };

  return (
    <header
      style={BODY}
      className="sticky top-0 z-30 flex items-center justify-between h-16 px-5 sm:px-6 lg:px-8 bg-background/80 backdrop-blur-xl border-b border-border text-foreground transition-colors duration-200"
    >
      {/* Kiri: Breadcrumb dan Judul Halaman */}
      <div className="flex items-center gap-3 pl-12 lg:pl-0">
        <div style={MONO} className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>blankon.tech</span>
          <span>/</span>
          <span className="font-semibold text-foreground">internal</span>
          <span>/</span>
        </div>
        <h1
          style={HEADING}
          className="text-sm sm:text-base font-bold text-foreground tracking-tight"
        >
          {getPageTitle()}
        </h1>
      </div>

      {/* Kanan: Kontrol & Tombol Aksi */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Indikator Keamanan Edge */}
        <div
          style={MONO}
          className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/60 border border-border text-xs text-foreground font-medium"
        >
          <Shield
            className="w-3.5 h-3.5"
            style={{ color: "var(--accent-color)" }}
          />
          <span>Keamanan Edge: Aktif</span>
        </div>

        {/* Tautan ke Website Profil Publik */}
        <a
          href="https://www.blankon.tech"
          target="_blank"
          rel="noreferrer"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-foreground bg-card border border-border hover:bg-muted transition-colors shadow-sm"
          title="Buka Website Profil Publik (Repo 1)"
        >
          <span>Website Profil</span>
          <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
        </a>

        {/* Tombol Notifikasi */}
        <div className="relative">
          <button
            onClick={() => setShowNotification(!showNotification)}
            className="relative p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors border border-transparent hover:border-border"
            aria-label="Lihat Notifikasi"
          >
            <Bell className="w-4 h-4" />
            <span
              className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
              style={{ backgroundColor: "var(--accent-color)" }}
            />
          </button>

          {showNotification && (
            <div className="absolute right-0 mt-2 w-80 sm:w-88 p-3.5 rounded-2xl bg-card border border-border shadow-xl text-xs space-y-2.5 z-50 animate-fade-in">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <span
                  style={MONO}
                  className="font-bold text-foreground text-[11px] uppercase tracking-wider"
                >
                  Pemberitahuan Sistem
                </span>
                <span
                  style={{ ...MONO, color: "var(--accent-color)" }}
                  className="text-[10px] font-semibold"
                >
                  Waktu Nyata
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-muted/50 border border-border/60 space-y-1">
                <div className="flex items-center gap-1.5 text-foreground font-medium">
                  <Lock className="w-3.5 h-3.5" style={{ color: "var(--accent-color)" }} />
                  <span>Proteksi Gateway Terverifikasi</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Gerbang Cloudflare memvalidasi sesi internal domain @blankon.tech secara terenkripsi.
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-muted/50 border border-border/60 space-y-1">
                <div className="flex items-center gap-1.5 text-foreground font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" style={{ color: "var(--accent-color)" }} />
                  <span>Sinkronisasi Cloudflare Pages</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Cache build internal tersinkronisasi optimal dengan latensi respons 0.04s di edge.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Tombol Pengubah Mode Terang / Gelap */}
        <ThemeToggle />
      </div>
    </header>
  );
}
