"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import {
  LayoutDashboard,
  FolderGit2,
  Users2,
  Building2,
  ServerCog,
  ShieldCheck,
  BookOpen,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Radio,
  Send,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { MONO, HEADING, BODY } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Ikhtisar Utama", href: "/", icon: LayoutDashboard },
  { label: "Projek & Sprint", href: "/projects", icon: FolderGit2, badge: "5 Aktif" },
  { label: "Tim & Kapasitas", href: "/team", icon: Users2, badge: "7 Daring" },
  { label: "Karyawan & Hak Akses", href: "/employees", icon: ShieldCheck, badge: "RBAC D1" },
  { label: "Klien Korporat", href: "/clients", icon: Building2 },
  { label: "Promosi & Penawaran", href: "/promotions", icon: Send, badge: "Kampanye" },
  { label: "Infrastruktur & Edge", href: "/infrastructure", icon: ServerCog, badge: "Aktif" },
  { label: "Dokumentasi Arsitektur", href: "/architecture", icon: BookOpen },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout, switchAccount } = useAuth();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/" || pathname === "";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Tombol navigasi mobile */}
      <div className="lg:hidden fixed top-3.5 left-4 z-50">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-xl bg-card border border-border text-foreground shadow-sm hover:bg-muted transition-colors"
          aria-label="Buka Menu Navigasi"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Lapisan overlay pada mobile */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity"
        />
      )}

      {/* Kontainer Sidebar */}
      <aside
        style={BODY}
        className={`fixed top-0 bottom-0 left-0 z-40 w-72 flex flex-col bg-card border-r border-border transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header Identitas Brand */}
        <div className="p-5 border-b border-border">
          <Link href="/" className="flex items-center gap-3 group">
            {/* Logo BlankOn yang mendukung mode terang dan gelap */}
            <div className="relative h-8 w-auto flex items-center">
              {/* Mode Terang: Logo BlankOn Hitam/Lime */}
              <Image
                src="https://www.blankon.tech/BlankOn%20Logo.svg"
                alt="Logo BlankOn Digital Tech"
                width={120}
                height={28}
                priority
                className="h-7 w-auto object-contain dark:hidden"
              />
              {/* Mode Gelap: Logo BlankOn Putih/Kuning */}
              <Image
                src="https://www.blankon.tech/BlankOn%20Logo%20Dark-Mode.svg"
                alt="Logo BlankOn Digital Tech Dark"
                width={120}
                height={28}
                priority
                className="h-7 w-auto object-contain hidden dark:block"
              />
            </div>
            <span
              style={MONO}
              className="text-[9px] font-bold tracking-widest px-1.5 py-0.5 rounded bg-foreground text-background uppercase"
            >
              BlankOn Digital Tech
            </span>
          </Link>

          <p className="mt-2 text-[11px] text-muted-foreground font-mono">
            Portal Manajemen Internal
          </p>

          {/* Status Gerbang Edge Cloudflare */}
          <div className="mt-3.5 p-2.5 rounded-xl bg-muted/60 border border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: "var(--accent-color)" }}
                />
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ backgroundColor: "var(--accent-color)" }}
                />
              </span>
              <span style={MONO} className="text-[11px] font-medium text-foreground">
                Edge Cloudflare
              </span>
            </div>
            <span
              style={{ ...MONO, color: "var(--accent-color)" }}
              className="text-[10px] font-semibold tracking-wide"
            >
              100% TERHUBUNG
            </span>
          </div>
        </div>

        {/* Daftar Navigasi Utama */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div
            style={MONO}
            className="px-3 pb-2 text-[10px] font-bold tracking-wider text-muted-foreground uppercase"
          >
            Navigasi Utama
          </div>

          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs transition-all group ${
                  active
                    ? "bg-foreground text-background font-semibold shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/70 font-medium"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                      active ? "text-background" : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    style={MONO}
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      active
                        ? "bg-background/20 text-background"
                        : "bg-muted text-foreground border border-border"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Kartu Profil Pengguna & Simulasi Peran (RBAC) */}
        <div className="p-3 border-t border-border bg-muted/30">
          {/* Menu Simulasi Switch Role */}
          {showRoleMenu && (
            <div className="mb-2 p-2 rounded-xl bg-card border border-border shadow-lg space-y-1 animate-fade-in">
              <div
                style={MONO}
                className="px-2 py-1 text-[10px] font-bold text-muted-foreground uppercase"
              >
                Pilih Peran Karyawan (RBAC D1)
              </div>
              {[
                { email: "prastio@blankon.tech", label: "Direktur Utama (Pras Tio)" },
                { email: "harun@blankon.tech", label: "Manajer Teknis (Harun A.)" },
                { email: "galang@blankon.tech", label: "Manajer Projek (Galang C.)" },
                { email: "nikolas@blankon.tech", label: "Insinyur Senior (Nikolas G.)" },
              ].map((r) => (
                <button
                  key={r.email}
                  onClick={() => {
                    switchAccount(r.email);
                    setShowRoleMenu(false);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                    user?.email === r.email
                      ? "bg-muted text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  <span>{r.label}</span>
                  {user?.email === r.email && (
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: "var(--accent-color)" }}
                    />
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Baris Profil Pengguna */}
          <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-card border border-border">
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0 text-left"
              title="Klik untuk beralih peran simulasi"
              aria-label="Pilih peran pengguna"
            >
              <div className="relative w-8 h-8 rounded-full overflow-hidden bg-muted shrink-0 border border-border">
                {user?.avatar ? (
                  <Image
                    src={user.avatar}
                    alt={user.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-bold text-xs text-foreground">
                    {user?.name?.charAt(0) || "B"}
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-foreground truncate">
                  {user?.name || "Karyawan BlankOn"}
                </p>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <span className="font-mono truncate font-medium">
                    {user?.role}
                  </span>
                  <ChevronDown className="w-3 h-3 shrink-0" />
                </div>
              </div>
            </button>

            <button
              onClick={logout}
              title="Keluar dari sesi"
              aria-label="Keluar dari sesi"
              className="p-1.5 rounded-lg text-muted-foreground hover:text-red-600 hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
