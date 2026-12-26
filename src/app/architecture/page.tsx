"use client";

import React, { useState } from "react";
import {
  Layers,
  Copy,
  Check,
  Server,
  Lock,
  ArrowRight,
  ShieldAlert,
  FileCode,
} from "lucide-react";
import { ImsLayout } from "@/components/ims/ImsLayout";
import { HEADING, MONO, BODY } from "@/lib/utils";

export default function ArchitecturePage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const workerCode = `// cloudflare-deployment/gateway-worker.js
const PUBLIC_PAGES_ORIGIN = "https://blankon-public.pages.dev";
const INTERNAL_PAGES_ORIGIN = "https://blankon-ims.pages.dev";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // 1. ROUTING KE REPO INTERNAL (/internal & /internal/*)
    if (url.pathname === '/internal' || url.pathname.startsWith('/internal/')) {
      if (url.pathname === '/internal') {
        return Response.redirect(new URL('/internal/', url.origin), 301);
      }

      // Proteksi Pre-Auth Edge Check
      const isPublic = url.pathname.startsWith('/internal/login') || url.pathname.startsWith('/internal/_next/');
      const hasCookie = (request.headers.get('Cookie') || '').includes('blankon_ims_session=');
      const hasCfJwt = request.headers.get('Cf-Access-Jwt-Assertion');

      if (!isPublic && !hasCookie && !hasCfJwt) {
        return Response.redirect(new URL('/internal/login/', url.origin), 302);
      }

      // Proxy ke Cloudflare Pages Internal
      return proxyRequest(request, INTERNAL_PAGES_ORIGIN);
    }

    // 2. ROUTING KE REPO PUBLIC USER (Root /*)
    return proxyRequest(request, PUBLIC_PAGES_ORIGIN);
  }
};`;

  const nextConfigCode = `// next.config.ts (Repo Internal)
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  basePath: "/internal",       // Wajib: Awalan seluruh rute & _next/static
  trailingSlash: true,         // Wajib: Menghindari loop redirect di Pages
  output: "export",            // Ekspor statis ke direktori out/
  images: { unoptimized: true }
};

export default nextConfig;`;

  return (
    <ImsLayout>
      <div className="space-y-8 max-w-5xl" style={BODY}>
        {/* Header Halaman */}
        <div className="pb-2 border-b border-border">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-foreground text-background">
              <Layers className="w-4 h-4" />
            </span>
            <span
              style={MONO}
              className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
            >
              Cetak Biru Deployment Cloudflare
            </span>
          </div>
          <h1
            style={HEADING}
            className="text-2xl sm:text-3xl font-bold text-foreground mt-2 tracking-tight"
          >
            Arsitektur Dual-Repo pada 1 Domain (www.blankon.tech)
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-3xl leading-relaxed">
            Panduan lengkap bagaimana mengarahkan 2 repositori terpisah ke 1 domain utama menggunakan Cloudflare Edge Worker Gateway dan proteksi sebelum aplikasi dimuat.
          </p>
        </div>

        {/* Diagram Visual Alur Permintaan HTTP */}
        <div className="p-6 rounded-2xl bg-card border border-border shadow-sm text-foreground space-y-6">
          <h2
            style={MONO}
            className="text-xs font-bold text-foreground uppercase tracking-wider"
          >
            Peta Alur Permintaan HTTP (Edge Reverse Proxy)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            {/* Langkah 1: Pengunjung / Karyawan */}
            <div className="p-4 rounded-xl bg-muted/50 border border-border text-center space-y-2">
              <span style={MONO} className="text-[10px] text-muted-foreground">Pengunjung / Karyawan</span>
              <p style={MONO} className="text-xs font-bold text-foreground">www.blankon.tech</p>
              <div style={MONO} className="text-[11px] text-muted-foreground">HTTPS Port 443</div>
            </div>

            {/* Langkah 2: Edge Worker Gateway */}
            <div className="p-5 rounded-xl bg-muted border border-border text-center space-y-2 relative">
              <span style={MONO} className="text-[10px] font-bold text-foreground">
                Cloudflare Edge Worker Gateway
              </span>
              <p style={MONO} className="text-xs font-bold text-foreground">
                Rute: www.blankon.tech/*
              </p>
              <p className="text-[11px] text-muted-foreground">
                Pemeriksaan path &amp; Verifikasi Pre-Auth Guard
              </p>
            </div>

            {/* Langkah 3: Destinasi Asal */}
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-muted/40 border border-border text-xs">
                <span style={MONO} className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                  Jalur: /*
                </span>
                <p className="font-semibold text-foreground">Repo 1: Halaman Publik</p>
                <p style={MONO} className="text-[10px] text-muted-foreground">blankon-public.pages.dev</p>
              </div>

              <div className="p-3.5 rounded-xl bg-muted/40 border border-border text-xs">
                <span
                  style={{ ...MONO, color: "var(--accent-color)" }}
                  className="text-[10px] font-bold"
                >
                  Jalur: /internal/*
                </span>
                <p className="font-semibold text-foreground">Repo 2: Halaman IMS (Repositori Ini)</p>
                <p style={MONO} className="text-[10px] text-muted-foreground">blankon-ims.pages.dev</p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Langkah Esensial Konfigurasi */}
        <div className="space-y-6">
          {/* Langkah 1: basePath Next.js */}
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span
                  style={{ ...MONO, color: "var(--accent-color)" }}
                  className="text-xs font-bold"
                >
                  LANGKAH 1
                </span>
                <h3 style={HEADING} className="text-base font-bold text-foreground mt-0.5">
                  Konfigurasi basePath Next.js di Repo Internal (Sudah Terpasang)
                </h3>
              </div>
              <button
                onClick={() => copyToClipboard(nextConfigCode, "nextconfig")}
                style={MONO}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs bg-muted border border-border text-foreground hover:bg-muted/80 transition-colors"
              >
                {copiedCode === "nextconfig" ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Salin Konfigurasi</span>
              </button>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Dengan <code className="font-semibold text-foreground font-mono">basePath: &quot;/internal&quot;</code>, seluruh bundel JavaScript Next.js akan dimuat dari <code className="font-mono text-foreground">/internal/_next/static/...</code> sehingga tidak bertabrakan dengan aset Repo Publik di <code className="font-mono text-foreground">/_next/static/...</code>.
            </p>
            <pre
              style={MONO}
              className="p-4 rounded-xl bg-muted/60 text-foreground text-xs overflow-x-auto border border-border"
            >
              <code>{nextConfigCode}</code>
            </pre>
          </div>

          {/* Langkah 2: Worker Gateway */}
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span
                  style={{ ...MONO, color: "var(--accent-color)" }}
                  className="text-xs font-bold"
                >
                  LANGKAH 2
                </span>
                <h3 style={HEADING} className="text-base font-bold text-foreground mt-0.5">
                  Kode Cloudflare Edge Gateway Worker
                </h3>
              </div>
              <button
                onClick={() => copyToClipboard(workerCode, "worker")}
                style={MONO}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs bg-muted border border-border text-foreground hover:bg-muted/80 transition-colors"
              >
                {copiedCode === "worker" ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Salin Worker</span>
              </button>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Worker ini dideploy melalui Wrangler CLI atau langsung pada Dashboard Cloudflare menu <strong>Workers &amp; Pages</strong>. Berkas siap pakai tersimpan di <code className="font-mono text-foreground font-semibold">cloudflare-deployment/gateway-worker.js</code>.
            </p>
            <pre
              style={MONO}
              className="p-4 rounded-xl bg-muted/60 text-foreground text-xs overflow-x-auto border border-border"
            >
              <code>{workerCode}</code>
            </pre>
          </div>

          {/* Langkah 3: Proteksi Pra-Muat Zero Trust */}
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <div>
              <span
                style={{ ...MONO, color: "var(--accent-color)" }}
                className="text-xs font-bold"
              >
                LANGKAH 3 (KEAMANAN ENTERPRISE)
              </span>
              <h3 style={HEADING} className="text-base font-bold text-foreground mt-0.5">
                Proteksi Sebelum Aplikasi Dimuat (Cloudflare Zero Trust Access)
              </h3>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Untuk memastikan pengguna luar tidak dapat mengunduh bundel aplikasi internal:
            </p>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-muted/50 border border-border flex items-start gap-2.5">
                <span style={MONO} className="font-bold text-foreground">1.</span>
                <p className="text-muted-foreground">
                  Buka Cloudflare Dashboard &rarr; <strong>Zero Trust</strong> &rarr; <strong>Access</strong> &rarr; <strong>Applications</strong> &rarr; <strong>Add an Application</strong> (Self-hosted).
                </p>
              </div>
              <div className="p-3 rounded-xl bg-muted/50 border border-border flex items-start gap-2.5">
                <span style={MONO} className="font-bold text-foreground">2.</span>
                <p className="text-muted-foreground">
                  Isi Application Domain: <code className="font-mono font-bold text-foreground">www.blankon.tech</code> dengan Jalur (Path): <code className="font-mono font-bold text-foreground">/internal*</code>.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-muted/50 border border-border flex items-start gap-2.5">
                <span style={MONO} className="font-bold text-foreground">3.</span>
                <p className="text-muted-foreground">
                  Tambahkan Aturan Kebijakan (Policy): Tindakan <code className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">Allow</code>, kriteria domain email <code className="font-mono font-bold text-foreground">@blankon.tech</code> (melalui Email OTP atau Google Workspace).
                </p>
              </div>
            </div>
          </div>

          {/* Langkah 4: SuperTokens & D1 */}
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span
                  style={{ ...MONO, color: "var(--accent-color)" }}
                  className="text-xs font-bold"
                >
                  LANGKAH 4 (SUPERTOKENS &amp; CLOUDFLARE D1)
                </span>
                <h3 style={HEADING} className="text-base font-bold text-foreground mt-0.5">
                  Autentikasi OAuth Pihak Ketiga &amp; Validasi Pre-Provisioning D1
                </h3>
              </div>
              <button
                onClick={() => copyToClipboard(`// SuperTokens hook memblokir pendaftaran mandiri
ThirdParty.init({
  signInAndUpFeature: { providers: [ ... ] },
  override: {
    functions: (original) => ({
      ...original,
      signInUp: async function(input) {
        // Cek database Cloudflare D1
        const employee = await env.DB.prepare("SELECT * FROM employees WHERE email = ? AND status = 'ACTIVE'").bind(input.email).first();
        if (!employee) throw new Error("Akses ditolak: Akun belum didaftarkan di Cloudflare D1.");
        const res = await original.signInUp(input);
        await UserRoles.addRoleToUser(res.user.id, employee.role);
        return res;
      }
    })
  }
})`, "supertokens_d1")}
                style={MONO}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs bg-muted border border-border text-foreground hover:bg-muted/80 transition-colors"
              >
                {copiedCode === "supertokens_d1" ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Salin Hook</span>
              </button>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Dengan memverifikasi email terhadap tabel <code className="font-mono text-foreground font-semibold">employees</code> di Cloudflare D1 sebelum SuperTokens menerbitkan sesi, tidak ada pengguna yang dapat mendaftar mandiri. Peran otomatis ditetapkan dari D1.
            </p>
            <div
              style={MONO}
              className="p-3.5 rounded-xl bg-muted/60 text-xs text-foreground border border-border space-y-1"
            >
              <p className="text-emerald-600 dark:text-emerald-400"># Inisialisasi Database D1 via Wrangler CLI</p>
              <p className="text-muted-foreground">npx wrangler d1 create blankon_ims_d1</p>
              <p className="text-muted-foreground">npx wrangler d1 execute blankon_ims_d1 --file=./d1/schema.sql</p>
              <p className="text-muted-foreground">npx wrangler d1 execute blankon_ims_d1 --file=./d1/seed.sql</p>
            </div>
          </div>
        </div>
      </div>
    </ImsLayout>
  );
}
