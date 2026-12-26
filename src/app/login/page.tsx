"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldAlert,
  ArrowRight,
  ArrowLeft,
  KeyRound,
  ExternalLink,
  X,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/lib/auth-context";
import { d1Store } from "@/lib/supertokens/d1-auth";
import { cn, DISPLAY, BODY, MONO, HEADING } from "@/lib/utils";

type OAuthProvider = "google" | "github" | "microsoft" | "sso";

interface ProviderConfig {
  id: OAuthProvider;
  name: string;
  tag: string;
  description: string;
  icon: React.ReactNode;
}

interface ShowcaseQuote {
  quote: string;
  author: string;
  role: string;
  department: string;
  image: string;
}

export default function LoginPage() {
  const { loginWithOAuth, isLoading } = useAuth();
  const [activeModalProvider, setActiveModalProvider] = useState<ProviderConfig | null>(null);
  const [customEmail, setCustomEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<{ title: string; desc: string } | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);

  const employees = d1Store.getEmployees();

  const SHOWCASE_QUOTES: ShowcaseQuote[] = [
    {
      quote:
        "“We together, deploy the future. Kami merancang arsitektur sistem berskala besar yang aman, andal, dan inovatif dari skala startup hingga enterprise.”",
      author: "Pras Tio Rifki Wijaya",
      role: "Co-Founder & Lead Architect",
      department: "BlankOn Digital Tech",
      image:
        "https://images.unsplash.com/photo-1498036882173-b41c28a8ba34?w=1400&auto=format&fit=crop&q=80",
    },
    {
      quote:
        "“Infrastruktur cloud berkinerja tinggi di edge dengan Cloudflare D1 dan Zero Trust memberikan perlindungan instan untuk seluruh ekosistem internal kami.”",
      author: "Harun Al Rasyid",
      role: "Co-Founder & Chief Technology Officer",
      department: "BlankOn Digital Tech",
      image:
        "https://images.unsplash.com/photo-1535957998253-26ae1ef29506?w=1400&auto=format&fit=crop&q=80",
    },
    {
      quote:
        "“Kecepatan sprint dan presisi delivery sistem menjadi kunci keberhasilan transformasi digital bagi seluruh mitra klien enterprise kami.”",
      author: "Galang Arsandy Noverdan Putra",
      role: "Co-Founder & Head of Project Delivery",
      department: "BlankOn Digital Tech",
      image:
        "https://images.unsplash.com/photo-1693880269247-97721478c508?w=1400&auto=format&fit=crop&q=80",
    },
  ];

  const currentQuote = SHOWCASE_QUOTES[activeQuoteIndex];

  const handlePrevQuote = () => {
    setActiveQuoteIndex((prev) => (prev === 0 ? SHOWCASE_QUOTES.length - 1 : prev - 1));
  };

  const handleNextQuote = () => {
    setActiveQuoteIndex((prev) => (prev === SHOWCASE_QUOTES.length - 1 ? 0 : prev + 1));
  };

  const PROVIDERS: ProviderConfig[] = [
    {
      id: "google",
      name: "Google Workspace",
      tag: "@blankon.tech",
      description: "Masuk menggunakan akun email resmi Google Workspace perusahaan",
      icon: (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
          />
        </svg>
      ),
    },
    {
      id: "github",
      name: "GitHub Enterprise",
      tag: "Developer Org",
      description: "Otentikasi melalui organisasi GitHub BlankOn Digital Tech",
      icon: (
        <svg className="w-5 h-5 shrink-0 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
    },
    {
      id: "microsoft",
      name: "Microsoft 365 / Azure AD",
      tag: "MS Corporate",
      description: "Masuk dengan Microsoft Entra ID / Akun Korporasi MS 365",
      icon: (
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 21 21">
          <rect x="1" y="1" width="9" height="9" fill="#f25022" />
          <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
          <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
          <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
        </svg>
      ),
    },
    {
      id: "sso",
      name: "Corporate SSO / SAML",
      tag: "Identity Federation",
      description: "Federasi identitas terpusat (Okta, Auth0, atau SAML 2.0)",
      icon: <KeyRound className="w-5 h-5 shrink-0 text-foreground" />,
    },
  ];

  const handleProviderClick = (provider: ProviderConfig) => {
    setErrorMessage(null);
    setSuccessMessage(null);
    setCustomEmail("");
    setActiveModalProvider(provider);
  };

  const handleExecuteLogin = async (email: string) => {
    if (!activeModalProvider) return;
    setIsSubmitting(true);
    setErrorMessage(null);

    const res = await loginWithOAuth(activeModalProvider.id, email);

    if (!res.success) {
      setIsSubmitting(false);
      setErrorMessage({
        title: res.errorTitle || "Akses Ditolak",
        desc: res.errorMessage || "Email belum didaftarkan di Cloudflare D1 oleh Pengelola Sistem.",
      });
    } else {
      setSuccessMessage("Verifikasi SuperTokens & Cloudflare D1 Berhasil. Memuat IMS...");
      setTimeout(() => {
        setIsSubmitting(false);
      }, 500);
    }
  };

  return (
    <div className="min-h-screen w-full bg-background text-foreground transition-colors duration-300 font-sans selection:bg-[var(--accent-color)] selection:text-black flex flex-col justify-between">
      {/* ── Main Split-Screen Layout ──────────────────────────────────────── */}
      <div className="flex-1 w-full grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        {/* ── LEFT COLUMN: Brand, Content, & Provider Buttons ────────────── */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between p-6 sm:p-10 lg:p-14 xl:p-8">
          {/* Top Brand Header */}
          <div className="w-full flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative flex h-8 w-8 items-center justify-center shrink-0">
                <Image
                  src="https://www.blankon.tech/BlankOn%20Logo.svg"
                  alt="BlankOn"
                  width={30}
                  height={30}
                  className="block object-contain dark:hidden"
                />
                <Image
                  src="https://www.blankon.tech/BlankOn%20Logo%20Dark-Mode.svg"
                  alt="BlankOn"
                  width={30}
                  height={30}
                  className="hidden object-contain dark:block"
                />
              </div>

              <div className="flex items-baseline gap-2">
                <span
                  className="md:text-[15px] text-[20px] uppercase font-black tracking-[-0.02em] text-foreground"
                  style={MONO}
                >
                  BlankOn Digital Tech
                </span>
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground hidden sm:inline-block"
                  style={MONO}
                >
                  | We Together, Deploy The Future
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-2">
              <a
                href="https://www.blankon.tech"
                target="_blank"
                rel="noreferrer"
                className="hidden xl:inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground transition-colors py-1.5 px-2.5 border border-border"
                style={MONO}
              >
                <span>Website</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <ThemeToggle />
            </div>
          </div>

          {/* Center Auth Card Content */}
          <div className="my-auto py-10 w-full max-w-full mx-auto space-y-7 bg-[var(--card)] dark:bg-[#1A1A1A] border-1 border-(--accent-color) p-4 md:p-6 animate-fade-in">
            {/* Eyebrow & Title */}
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2">
                <span
                  className="w-1 h-5 inline-block"
                  style={{ backgroundColor: "var(--accent-color)" }}
                />
                <span
                  className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground"
                  style={MONO}
                >
                  INTERNAL MANAGEMENT SYSTEM [IMS]
                </span>
              </div>

              <h1
                className="text-3xl sm:text-[38px] font-black tracking-[-0.035em] text-foreground leading-[1.08]"
                style={DISPLAY}
              >
                Portal Digital - BlankOn Digital Tech
              </h1>

              <p
                className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed"
                style={BODY}
              >
                Akses khusus personel terotorisasi. Silakan lanjutkan menggunakan salah satu penyedia identitas korporasi di bawah ini.
              </p>
            </div>

            {/* Strict Invite-Only Notice */}
            <div className="p-3.5 border border-(--accent-color) bg-[var(--card)] dark:bg-[#1A1A1A] backdrop-blur-sm flex items-start gap-3">
              <ShieldAlert
                className="w-4 h-4 shrink-0 mt-0.5"
                style={{ color: "var(--accent-color)" }}
              />
              <div className="space-y-0.5">
                <p
                  className="text-[12px] font-semibold uppercase tracking-[0.12em] text-foreground"
                  style={MONO}
                >
                  Registrasi Mandiri Dinonaktifkan
                </p>
                <p className="text-[12px] text-muted-foreground text-justify leading-snug" style={BODY}>
                  Hak akses dan role dikonfigurasi langsung oleh Administrator <b>BlankOn Digital Tech</b>. Akun di luar daftar tidak dapat mengakses sistem ini.
                  Jika Anda belum memiliki akun, silakan hubungi Administrator <b>BlankOn Digital Tech</b> di <a className="font-bold text-(--accent-color)" href="mailto:blankondigitaltech@gmail.com">blankondigitaltech@gmail.com</a> atau <a className="font-bold text-(--accent-color)" href="mailto:blankondev@hotmail.com">blankondev@hotmail.com</a> <i style={BODY}>(Jika Anda memiliki akun, silakan lanjutkan menggunakan salah satu penyedia identitas yang terdaftar di bawah ini).</i>
                </p>
              </div>
            </div>

            {/* ── 4 Authentication Provider Buttons Only ─────────────────── */}
            <div className="space-y-2.5">
              <div
                className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-1 block"
                style={MONO}
              >
                Pilih Layanan Autentikasi
              </div>

              {PROVIDERS.map((provider) => (
                <button
                  key={provider.id}
                  type="button"
                  onClick={() => handleProviderClick(provider)}
                  disabled={isLoading}
                  className={cn(
                    "w-full flex items-center justify-between p-3.5 sm:p-4",
                    "border border-border bg-card hover:bg-muted/50 text-foreground",
                    "transition-all duration-200 group text-left cursor-pointer",
                    "hover:border-foreground/30 active:scale-[0.99] disabled:opacity-50"
                  )}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex items-center justify-center w-6 h-6 shrink-0">
                      {provider.icon}
                    </div>

                    <div className="min-w-0">
                      <p
                        className="text-[13px] font-bold text-foreground tracking-[-0.01em]"
                        style={HEADING}
                      >
                        {provider.name}
                      </p>
                      <p className="text-[11px] text-muted-foreground truncate" style={BODY}>
                        {provider.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pl-3 shrink-0">
                    <span
                      className="hidden sm:inline-block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70"
                      style={MONO}
                    >
                      {provider.tag}
                    </span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                  </div>
                </button>
              ))}
            </div>

            {/* Footer Security Badge */}
            <div className="pt-2 border-t border-border flex items-center justify-between text-[10px] font-mono text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-color)]" />
                <span>CLOUDFLARE D1 PROTECTED</span>
              </div>
              <span>SUPERTOKENS RBAC ENGINE</span>
            </div>
          </div>

          {/* Bottom Left Footer */}
          <div className="w-full pt-6 border-t border-border/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-muted-foreground">
            <p style={BODY}>&copy; 2026 BlankOn Digital Tech | All rights reserved.</p>
            <div className="flex items-center gap-2" style={MONO}>
              <span>EDGE ROUTER</span>
              <span>&bull;</span>
              <span>TLS 1.3</span>
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN: Showcase Visual Card (Matches Split Layout) ─── */}
        <div className="hidden lg:flex lg:col-span-6 xl:col-span-7 p-4 lg:p-6 flex-col">
          <div className="relative w-full h-full min-h-[640px] rounded-tr-[28px] md:rounded-tl-[100px] md:rounded-br-[100px] md:rounded-bl-none md:rounded-tr-none overflow-hidden border border-border shadow-2xl flex flex-col justify-between p-8 xl:p-12">
            {/* Background Image */}
            <Image
              src={currentQuote.image}
              alt="BlankOn Tech Showcase"
              fill
              priority
              className="object-cover object-left-top filter grayscale contrast-105 transition-all duration-700 brightness-[0.78] dark:brightness-[0.65]"
            />

            {/* Gradient Overlays for High Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/25 pointer-events-none" />

            {/* Top Badge inside Right Visual Panel */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white/90">
                <span
                  className="w-2 h-2 rounded-full inline-block animate-pulse"
                  style={{ backgroundColor: "var(--accent-color)" }}
                />
                <span>BLANKON DIGITAL TECH | 2026</span>
              </div>

              <div className="text-[11px] font-mono text-white/60 tracking-wider">
                {String(activeQuoteIndex + 1).padStart(2, "0")} /{" "}
                {String(SHOWCASE_QUOTES.length).padStart(2, "0")}
              </div>
            </div>

            {/* Bottom Quote & Attribution with Carousel Arrows */}
            <div className="relative z-10 space-y-6">
              {/* Quote Text */}
              <blockquote
                className="text-xl sm:text-2xl xl:text-3xl font-medium text-white leading-snug tracking-[-0.02em] max-w-2xl text-balance drop-shadow-sm"
                style={DISPLAY}
              >
                {currentQuote.quote}
              </blockquote>

              {/* Author & Carousel Navigation Row */}
              <div className="flex items-end justify-between pt-2">
                <div className="space-y-1">
                  <p className="text-base sm:text-lg font-bold text-white tracking-[-0.01em]" style={HEADING}>
                    {currentQuote.author}
                  </p>
                  <p className="text-xs sm:text-sm text-white/80 font-medium" style={BODY}>
                    {currentQuote.role}
                  </p>
                  <p className="text-xs text-white/50 font-mono tracking-wider">
                    {currentQuote.department}
                  </p>
                </div>

                {/* Carousel Controls (Exact placement like provided screenshot) */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevQuote}
                    className="w-10 h-10 rounded-full border border-white/25 bg-black/30 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-all active:scale-95 cursor-pointer"
                    aria-label="Previous Showcase"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextQuote}
                    className="w-10 h-10 rounded-full border border-white/25 bg-black/30 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-all active:scale-95 cursor-pointer"
                    aria-label="Next Showcase"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Interactive OAuth Account Selection Modal ────────────────────── */}
      {activeModalProvider && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-md bg-card border border-border p-6 sm:p-7 shadow-2xl relative text-foreground">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="p-2 border border-border bg-background">
                  {activeModalProvider.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground" style={HEADING}>
                    Masuk dengan {activeModalProvider.name}
                  </h3>
                  <p className="text-[11px] text-muted-foreground font-mono">
                    Pilih akun @blankon.tech terdaftar
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveModalProvider(null);
                  setErrorMessage(null);
                }}
                className="p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Error Alert inside Modal */}
            {errorMessage && (
              <div className="mt-4 p-3.5 border border-destructive/40 bg-destructive/10 text-destructive text-xs space-y-1">
                <div className="flex items-center gap-2 font-bold font-mono text-[11px] uppercase">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage.title}</span>
                </div>
                <p className="text-[11px] text-foreground/80 leading-relaxed" style={BODY}>
                  {errorMessage.desc}
                </p>
              </div>
            )}

            {/* Success Message */}
            {successMessage && (
              <div className="mt-4 p-3.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2 font-mono">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Select Whitelisted D1 Account */}
            <div className="mt-5 space-y-2">
              <span
                className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground block"
                style={MONO}
              >
                Akun Terdaftar di Cloudflare D1
              </span>

              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {employees.slice(0, 4).map((emp) => (
                  <button
                    key={emp.id}
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleExecuteLogin(emp.email)}
                    className="w-full flex items-center justify-between p-2.5 border border-border bg-background hover:border-foreground/40 transition-colors text-left group cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-foreground truncate" style={BODY}>
                        {emp.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground font-mono truncate">
                        {emp.email}
                      </p>
                    </div>

                    <span
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-none border border-border text-foreground shrink-0"
                      style={MONO}
                    >
                      {emp.role}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Test Other Email / Non-whitelisted */}
            <div className="mt-5 pt-4 border-t border-border space-y-3">
              <span
                className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground block"
                style={MONO}
              >
                Atau Ketik Email Akun Lain (Uji Validasi D1)
              </span>

              <div className="flex gap-2">
                <input
                  type="email"
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  placeholder="nama@blankon.tech"
                  className="flex-1 px-3 py-2 text-xs border border-border bg-background text-foreground font-mono focus:outline-none focus:border-foreground"
                />
                <button
                  type="button"
                  disabled={!customEmail || isSubmitting}
                  onClick={() => handleExecuteLogin(customEmail)}
                  className="px-4 py-2 text-xs font-semibold bg-foreground text-background hover:opacity-90 disabled:opacity-40 transition-opacity font-mono cursor-pointer shrink-0"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <span>Verifikasi</span>
                  )}
                </button>
              </div>

              <p className="text-[10px] text-muted-foreground" style={BODY}>
                *Jika memasukkan email yang tidak terdaftar di D1, sistem akan langsung menolak dan mencatat upaya login ke audit log.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
