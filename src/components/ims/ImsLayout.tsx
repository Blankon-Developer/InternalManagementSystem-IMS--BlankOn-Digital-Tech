"use client";

import React from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { useAuth } from "@/lib/auth-context";
import { BODY, MONO } from "@/lib/utils";

export function ImsLayout({ children }: { children: React.ReactNode }) {
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <div
        style={BODY}
        className="min-h-screen flex items-center justify-center bg-background text-foreground transition-colors duration-200"
      >
        <div className="flex flex-col items-center gap-3">
          <div
            className="w-7 h-7 border-2 border-t-transparent rounded-full animate-spin"
            style={{ borderColor: "var(--accent-color)", borderTopColor: "transparent" }}
          />
          <p style={MONO} className="text-xs text-muted-foreground tracking-wide">
            Memverifikasi Sesi Internal BlankOn...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={BODY}
      className="min-h-screen bg-background text-foreground transition-colors duration-200 flex"
    >
      {/* Sidebar Navigasi Tetap */}
      <Sidebar />

      {/* Pembungkus Konten Utama */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-72">
        <Header />
        <main className="flex-1 p-5 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
