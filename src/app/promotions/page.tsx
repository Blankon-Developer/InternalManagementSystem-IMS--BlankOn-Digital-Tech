"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Send,
  MailCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  Building2,
  User,
  Tag,
  Copy,
  Check,
  Eye,
  RefreshCw,
  Smartphone,
  Monitor,
  Calendar,
  DollarSign,
  ShieldCheck,
  ExternalLink,
  ChevronRight,
  Layers,
} from "lucide-react";
import { ImsLayout } from "@/components/ims/ImsLayout";
import {
  BLANKON_SERVICES,
  INITIAL_RECIPIENTS,
  ServicePackage,
  PromotionRecipient,
  SentPromotionLog,
  promotionStore,
} from "@/lib/promotion-data";
import { HEADING, MONO, BODY, DISPLAY } from "@/lib/utils";

export default function PromotionsPage() {
  const [services] = useState<ServicePackage[]>(BLANKON_SERVICES);
  const [selectedService, setSelectedService] = useState<ServicePackage>(BLANKON_SERVICES[0]);
  const [recipients] = useState<PromotionRecipient[]>(INITIAL_RECIPIENTS);
  const [selectedRecipientType, setSelectedRecipientType] = useState<string>("existing");
  const [selectedExistingIndex, setSelectedExistingIndex] = useState<number>(0);

  // Form Field State
  const [companyName, setCompanyName] = useState(INITIAL_RECIPIENTS[0].company);
  const [picName, setPicName] = useState(INITIAL_RECIPIENTS[0].picName);
  const [recipientEmail, setRecipientEmail] = useState(INITIAL_RECIPIENTS[0].email);
  const [emailSubject, setEmailSubject] = useState(BLANKON_SERVICES[0].defaultSubject);
  const [introMessage, setIntroMessage] = useState(BLANKON_SERVICES[0].introMessage);
  const [customDiscount, setCustomDiscount] = useState(BLANKON_SERVICES[0].discountBadge);
  const [offerPrice, setOfferPrice] = useState(BLANKON_SERVICES[0].offerPrice);
  const [validUntil, setValidUntil] = useState("30 November 2026");

  // View States
  const [activeTab, setActiveTab] = useState<"composer" | "preview" | "logs">("composer");
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "mobile">("desktop");
  const [isSending, setIsSending] = useState(false);
  const [sendSuccessMessage, setSendSuccessMessage] = useState<string | null>(null);
  const [copiedHtml, setCopiedHtml] = useState(false);

  // Logs State
  const [logs, setLogs] = useState<SentPromotionLog[]>([]);

  useEffect(() => {
    setLogs(promotionStore.getLogs());
  }, []);

  // Update form fields when service changes
  const handleServiceSelect = (pkg: ServicePackage) => {
    setSelectedService(pkg);
    setEmailSubject(pkg.defaultSubject);
    setIntroMessage(pkg.introMessage);
    setCustomDiscount(pkg.discountBadge);
    setOfferPrice(pkg.offerPrice);
  };

  // Update recipient when existing selected
  const handleExistingRecipientSelect = (index: number) => {
    setSelectedExistingIndex(index);
    const rec = recipients[index];
    if (rec) {
      setCompanyName(rec.company);
      setPicName(rec.picName);
      setRecipientEmail(rec.email);
    }
  };

  // Kirim Promosi
  const handleSendPromotion = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setSendSuccessMessage(null);

    setTimeout(() => {
      const newLog = promotionStore.addLog({
        recipientCompany: companyName,
        recipientEmail: recipientEmail,
        picName: picName,
        serviceTitle: selectedService.title,
        subject: emailSubject,
        offerPrice: offerPrice,
        discountBadge: customDiscount,
      });

      setLogs(promotionStore.getLogs());
      setIsSending(false);
      setSendSuccessMessage(`Email penawaran berhasil dikirimkan ke ${recipientEmail}!`);
      setTimeout(() => setSendSuccessMessage(null), 5000);
    }, 1200);
  };

  // Salin HTML Email
  const copyHtmlCode = () => {
    const rawHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${emailSubject}</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #F6F6F3; margin: 0; padding: 30px;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; border: 1px solid rgba(0,0,0,0.1); overflow: hidden;">
    <tr>
      <td style="padding: 30px 40px; background: #0F0F0D; color: #FFFFFF; text-align: left;">
        <span style="font-family: monospace; font-size: 11px; color: #84C803; letter-spacing: 1px;">BLANKON DIGITAL TECH // PENAWARAN RESMI</span>
        <h1 style="margin: 10px 0 0; font-size: 20px; font-weight: bold;">${selectedService.title}</h1>
      </td>
    </tr>
    <tr>
      <td style="padding: 30px 40px; color: #0F0F0D; line-height: 1.6; font-size: 14px;">
        <p>Kepada Yth. <strong>${picName}</strong> di <strong>${companyName}</strong>,</p>
        <p>${introMessage}</p>
        <div style="background: #F6F6F3; border-radius: 12px; padding: 20px; margin: 20px 0; border: 1px solid rgba(0,0,0,0.08);">
          <span style="background: #84C803; color: #0F0F0D; font-weight: bold; font-size: 11px; padding: 3px 8px; border-radius: 4px;">${customDiscount}</span>
          <p style="margin: 10px 0 4px; font-size: 12px; color: #767672;">Biaya Investasi Penawaran:</p>
          <p style="margin: 0; font-size: 24px; font-weight: bold; color: #0F0F0D;">${offerPrice}</p>
          <p style="margin: 4px 0 0; font-size: 12px; color: #767672;">Estimasi Waktu: ${selectedService.timeline}</p>
        </div>
        <p style="font-weight: bold; margin-bottom: 8px;">Cakupan Fitur & Solusi:</p>
        <ul style="padding-left: 20px; margin: 0 0 20px;">
          ${selectedService.features.map((f) => `<li style="margin-bottom: 6px;">${f}</li>`).join("")}
        </ul>
        <div style="text-align: center; margin: 30px 0 10px;">
          <a href="https://www.blankon.tech" style="background: #0F0F0D; color: #FFFFFF; padding: 12px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 13px; display: inline-block;">Jadwalkan Diskusi Teknis & Demo &rarr;</a>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding: 20px 40px; background: #F6F6F3; border-top: 1px solid rgba(0,0,0,0.06); font-size: 11px; color: #767672; text-align: center;">
        <p style="margin: 0 0 4px;"><strong>PT BlankOn Digital Tech Indonesia</strong> &bull; &ldquo;We Together, Deploy The Future&rdquo;</p>
        <p style="margin: 0;">Portal: www.blankon.tech | Email: partnership@blankon.tech</p>
      </td>
    </tr>
  </table>
</body>
</html>
    `.trim();

    navigator.clipboard.writeText(rawHtml);
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 2000);
  };

  return (
    <ImsLayout>
      <div className="space-y-6" style={BODY}>
        {/* Header Halaman */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-foreground text-background">
                <Send className="w-4 h-4" />
              </span>
              <span
                style={MONO}
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Pemasaran &amp; Kemitraan Klien
              </span>
            </div>
            <h1
              style={HEADING}
              className="text-xl sm:text-2xl font-bold text-foreground mt-1 tracking-tight"
            >
              Email Promosi &amp; Penawaran Layanan
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              Rancang, kelola, pratinjau, dan kirimkan proposal penawaran layanan teknologi BlankOn Digital Tech ke klien korporat dan calon mitra.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={() => setActiveTab("preview")}
              style={MONO}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-card border border-border text-foreground hover:bg-muted text-xs font-semibold shadow-sm transition-all"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Lihat Pratinjau</span>
            </button>
            <button
              onClick={copyHtmlCode}
              style={MONO}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-muted text-foreground hover:bg-muted/80 text-xs font-semibold border border-border transition-all"
            >
              {copiedHtml ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedHtml ? "Kode Disalin" : "Salin HTML"}</span>
            </button>
          </div>
        </div>

        {/* 4 Kartu Metrik Promosi */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
            <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
              Promosi Terkirim
            </span>
            <div className="mt-3 flex items-baseline justify-between">
              <span style={HEADING} className="text-2xl font-bold text-foreground">
                {logs.length} Kampanye
              </span>
              <span style={MONO} className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                100% Terkirim
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Gateway Edge MailChannels</p>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
            <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
              Tingkat Keterbukaan
            </span>
            <div className="mt-3 flex items-baseline justify-between">
              <span
                style={{ ...HEADING, color: "var(--accent-color)" }}
                className="text-2xl font-bold"
              >
                78.4%
              </span>
              <span style={MONO} className="text-xs text-muted-foreground">Rata-rata 2.4x</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Tingkat Minat Tinggi</p>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
            <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
              Respons Diskusi Klien
            </span>
            <div className="mt-3 flex items-baseline justify-between">
              <span style={HEADING} className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                42.1%
              </span>
              <span style={MONO} className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">+8.5%</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Lanjut ke Tahap Sprint</p>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border shadow-sm">
            <span style={MONO} className="text-xs text-muted-foreground uppercase tracking-wider">
              Estimasi Nilai Pipeline
            </span>
            <div className="mt-3 flex items-baseline justify-between">
              <span style={HEADING} className="text-2xl font-bold text-foreground">
                Rp 485 Jt
              </span>
              <span style={MONO} className="text-xs text-muted-foreground">Q4 2026</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">Potensi Konversi Kontrak</p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 border-b border-border pb-2">
          <button
            onClick={() => setActiveTab("composer")}
            style={MONO}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "composer"
                ? "bg-foreground text-background shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            Penyusun Penawaran (Composer)
          </button>
          <button
            onClick={() => setActiveTab("preview")}
            style={MONO}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === "preview"
                ? "bg-foreground text-background shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Pratinjau Email Interaktif</span>
          </button>
          <button
            onClick={() => setActiveTab("logs")}
            style={MONO}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "logs"
                ? "bg-foreground text-background shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            Riwayat Pengiriman ({logs.length})
          </button>
        </div>

        {/* Notifikasi Pengiriman Sukses */}
        {sendSuccessMessage && (
          <div
            style={MONO}
            className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2 animate-fade-in"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{sendSuccessMessage}</span>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 1: PENYUSUN PENAWARAN (COMPOSER) */}
        {/* ========================================================================= */}
        {activeTab === "composer" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Kolom Kiri: Pilihan Paket Layanan BlankOn */}
            <div className="space-y-4">
              <div>
                <h2 style={HEADING} className="text-base font-bold text-foreground">
                  1. Pilih Paket Layanan
                </h2>
                <p className="text-xs text-muted-foreground">
                  Pilih salah satu spesialisasi teknologi BlankOn Digital Tech.
                </p>
              </div>

              <div className="space-y-3">
                {services.map((svc) => {
                  const isSelected = selectedService.id === svc.id;

                  return (
                    <div
                      key={svc.id}
                      onClick={() => handleServiceSelect(svc)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-card border-foreground/50 shadow-md ring-1 ring-foreground/20"
                          : "bg-card border-border hover:border-foreground/30 shadow-sm"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          style={MONO}
                          className="text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground font-semibold"
                        >
                          {svc.category}
                        </span>
                        <span
                          style={{ ...MONO, color: "var(--accent-color)" }}
                          className="text-[10px] font-bold"
                        >
                          {svc.discountBadge}
                        </span>
                      </div>

                      <h3 style={HEADING} className="text-sm font-bold text-foreground mt-2">
                        {svc.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                        {svc.tagline}
                      </p>

                      <div
                        style={MONO}
                        className="mt-3 pt-2.5 border-t border-border flex items-baseline justify-between text-xs"
                      >
                        <span className="line-through text-muted-foreground text-[11px]">
                          {svc.originalPrice}
                        </span>
                        <span className="font-bold text-foreground">
                          {svc.offerPrice}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Kolom Tengah & Kanan: Formulir Detail Kampanye & Klien */}
            <div className="lg:col-span-2 p-6 sm:p-7 rounded-2xl bg-card border border-border shadow-sm space-y-5">
              <div>
                <h2 style={HEADING} className="text-base font-bold text-foreground">
                  2. Konfigurasi Penawaran &amp; Penerima
                </h2>
                <p className="text-xs text-muted-foreground">
                  Tentukan profil klien penerima, subjek penawaran, dan penyesuaian pesan pembuka.
                </p>
              </div>

              <form onSubmit={handleSendPromotion} className="space-y-4 text-xs">
                {/* Opsi Pemilihan Klien */}
                <div className="space-y-2">
                  <label style={MONO} className="font-semibold text-foreground">
                    Target Penerima Penawaran
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRecipientType("existing");
                        handleExistingRecipientSelect(selectedExistingIndex);
                      }}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        selectedRecipientType === "existing"
                          ? "bg-muted border-foreground/40 font-semibold"
                          : "bg-card border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <p className="text-xs text-foreground font-bold">Klien Terdaftar di Sistem</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">Pilih dari database IMS</p>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRecipientType("custom");
                        setCompanyName("");
                        setPicName("");
                        setRecipientEmail("");
                      }}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        selectedRecipientType === "custom"
                          ? "bg-muted border-foreground/40 font-semibold"
                          : "bg-card border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <p className="text-xs text-foreground font-bold">Calon Mitra / Klien Baru</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">Input data prospek mandiri</p>
                    </button>
                  </div>

                  {selectedRecipientType === "existing" ? (
                    <div className="pt-1">
                      <select
                        value={selectedExistingIndex}
                        onChange={(e) => handleExistingRecipientSelect(Number(e.target.value))}
                        style={MONO}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-foreground text-xs focus:outline-none"
                      >
                        {recipients.map((rec, idx) => (
                          <option key={idx} value={idx}>
                            {rec.company} — PIC: {rec.picName} ({rec.email}) [{rec.segment}]
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                      <div className="space-y-1">
                        <label className="text-muted-foreground text-[11px]">Nama Perusahaan</label>
                        <input
                          type="text"
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="PT Mitra Inovasi"
                          className="w-full px-3 py-2 rounded-xl bg-card border border-border text-foreground text-xs focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-muted-foreground text-[11px]">Nama PIC (Kontak)</label>
                        <input
                          type="text"
                          required
                          value={picName}
                          onChange={(e) => setPicName(e.target.value)}
                          placeholder="Bpk. Hendra"
                          className="w-full px-3 py-2 rounded-xl bg-card border border-border text-foreground text-xs focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-muted-foreground text-[11px]">Email PIC</label>
                        <input
                          type="email"
                          required
                          value={recipientEmail}
                          onChange={(e) => setRecipientEmail(e.target.value)}
                          placeholder="hendra@mitra.co.id"
                          className="w-full px-3 py-2 rounded-xl bg-card border border-border text-foreground text-xs focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Subjek Email */}
                <div className="space-y-1.5 pt-1">
                  <label style={MONO} className="font-semibold text-foreground">
                    Subjek Email
                  </label>
                  <input
                    type="text"
                    required
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-foreground"
                  />
                </div>

                {/* Penyesuaian Harga & Diskon */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <label style={MONO} className="font-semibold text-foreground">
                      Badge Diskon / Promo
                    </label>
                    <input
                      type="text"
                      value={customDiscount}
                      onChange={(e) => setCustomDiscount(e.target.value)}
                      placeholder="Diskon 20% Sprint Q4"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-foreground text-xs focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label style={MONO} className="font-semibold text-foreground">
                      Biaya Investasi Penawaran
                    </label>
                    <input
                      type="text"
                      value={offerPrice}
                      onChange={(e) => setOfferPrice(e.target.value)}
                      placeholder="Rp 96.000.000"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-foreground text-xs focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label style={MONO} className="font-semibold text-foreground">
                      Masa Berlaku Promo
                    </label>
                    <input
                      type="text"
                      value={validUntil}
                      onChange={(e) => setValidUntil(e.target.value)}
                      placeholder="30 November 2026"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-foreground text-xs focus:outline-none"
                    />
                  </div>
                </div>

                {/* Pesan Pengantar Kustom */}
                <div className="space-y-1.5">
                  <label style={MONO} className="font-semibold text-foreground">
                    Pesan Pembuka Personalisasi
                  </label>
                  <textarea
                    rows={3}
                    value={introMessage}
                    onChange={(e) => setIntroMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-card border border-border text-foreground text-xs focus:outline-none focus:ring-1 focus:ring-foreground leading-relaxed"
                  />
                </div>

                {/* Tombol Aksi */}
                <div className="pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground" style={MONO}>
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Domain Pengirim: partnership@blankon.tech</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveTab("preview")}
                      style={MONO}
                      className="px-4 py-2 rounded-xl text-xs font-semibold bg-muted border border-border text-foreground hover:bg-muted/80 transition-colors"
                    >
                      Buka Pratinjau
                    </button>
                    <button
                      type="submit"
                      disabled={isSending}
                      style={MONO}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold bg-foreground text-background shadow-sm hover:opacity-90 disabled:opacity-50 transition-all"
                    >
                      {isSending ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Mengirimkan Penawaran...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Kirim Email Penawaran</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: PRATINJAU EMAIL INTERAKTIF (LIVE PREVIEW) */}
        {/* ========================================================================= */}
        {activeTab === "preview" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-card border border-border shadow-sm">
              <div className="space-y-0.5">
                <h3 style={HEADING} className="text-sm font-bold text-foreground">
                  Pratinjau Nyata Email Penawaran Layanan
                </h3>
                <p className="text-xs text-muted-foreground">
                  Format tata letak responsif yang akan ditampilkan di aplikasi email klien (Gmail, Outlook, Apple Mail).
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center p-1 rounded-xl bg-muted border border-border text-xs">
                  <button
                    onClick={() => setPreviewDevice("desktop")}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                      previewDevice === "desktop"
                        ? "bg-foreground text-background font-semibold shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Desktop</span>
                  </button>
                  <button
                    onClick={() => setPreviewDevice("mobile")}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                      previewDevice === "mobile"
                        ? "bg-foreground text-background font-semibold shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Mobile</span>
                  </button>
                </div>

                <button
                  onClick={copyHtmlCode}
                  style={MONO}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-foreground text-background text-xs font-semibold shadow-sm hover:opacity-90 transition-opacity"
                >
                  {copiedHtml ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedHtml ? "Tersalin!" : "Salin HTML"}</span>
                </button>
              </div>
            </div>

            {/* Email Container Canvas */}
            <div className="p-4 sm:p-8 rounded-2xl bg-muted/40 border border-border flex justify-center overflow-x-auto">
              <div
                className={`bg-card text-foreground rounded-2xl border border-border shadow-2xl overflow-hidden transition-all duration-300 ${
                  previewDevice === "mobile" ? "max-w-sm w-full" : "max-w-2xl w-full"
                }`}
              >
                {/* Header Mockup Email Client */}
                <div
                  style={MONO}
                  className="px-5 py-3 border-b border-border bg-muted/30 text-[11px] text-muted-foreground space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span>
                      <strong>Dari:</strong> BlankOn Partnerships &lt;partnership@blankon.tech&gt;
                    </span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      Terverifikasi DKIM &amp; SPF
                    </span>
                  </div>
                  <div className="truncate">
                    <strong>Kepada:</strong> {picName} &lt;{recipientEmail}&gt; ({companyName})
                  </div>
                  <div className="truncate">
                    <strong>Subjek:</strong> {emailSubject}
                  </div>
                </div>

                {/* Email Content Body */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Brand Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <div className="relative h-7 w-auto flex items-center">
                      <Image
                        src="https://www.blankon.tech/BlankOn%20Logo.svg"
                        alt="BlankOn"
                        width={110}
                        height={26}
                        className="h-6 w-auto object-contain dark:hidden"
                      />
                      <Image
                        src="https://www.blankon.tech/BlankOn%20Logo%20Dark-Mode.svg"
                        alt="BlankOn Dark"
                        width={110}
                        height={26}
                        className="h-6 w-auto object-contain hidden dark:block"
                      />
                    </div>
                    <span
                      style={MONO}
                      className="text-[9px] font-bold px-2 py-0.5 rounded bg-foreground text-background uppercase tracking-widest"
                    >
                      PENAWARAN RESMI
                    </span>
                  </div>

                  {/* Salam Pembuka */}
                  <div className="space-y-2 text-xs text-foreground/90 leading-relaxed">
                    <p>
                      Kepada Yth. <strong>{picName || "Bapak/Ibu Pimpinan"}</strong> di <strong>{companyName || "Perusahaan Mitra"}</strong>,
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      {introMessage}
                    </p>
                  </div>

                  {/* Kartu Penawaran Layanan */}
                  <div className="p-5 rounded-2xl bg-muted/50 border border-border space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        style={MONO}
                        className="text-[10px] px-2 py-0.5 rounded bg-muted text-muted-foreground font-semibold border border-border"
                      >
                        {selectedService.category}
                      </span>
                      <span
                        style={{ ...MONO, color: "var(--accent-color)" }}
                        className="text-xs font-bold"
                      >
                        ★ {customDiscount}
                      </span>
                    </div>

                    <div>
                      <h4 style={HEADING} className="text-base sm:text-lg font-bold text-foreground">
                        {selectedService.title}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {selectedService.tagline}
                      </p>
                    </div>

                    {/* Harga Penawaran */}
                    <div className="p-3.5 rounded-xl bg-card border border-border flex items-baseline justify-between">
                      <div>
                        <span style={MONO} className="text-[10px] text-muted-foreground uppercase">
                          Biaya Investasi Spesial
                        </span>
                        <div className="flex items-baseline gap-2 mt-0.5">
                          <span style={HEADING} className="text-xl sm:text-2xl font-bold text-foreground">
                            {offerPrice}
                          </span>
                          <span style={MONO} className="text-xs line-through text-muted-foreground">
                            {selectedService.originalPrice}
                          </span>
                        </div>
                      </div>
                      <div className="text-right" style={MONO}>
                        <span className="text-[10px] text-muted-foreground block">Waktu Delivery</span>
                        <span className="text-xs font-semibold text-foreground">{selectedService.timeline}</span>
                      </div>
                    </div>

                    {/* Fitur yang Didapat */}
                    <div className="space-y-2 pt-1 text-xs">
                      <p style={MONO} className="text-[11px] font-bold text-foreground uppercase tracking-wide">
                        Cakupan Solusi &amp; Garansi yang Termasuk:
                      </p>
                      <ul className="space-y-1.5">
                        {selectedService.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2 text-foreground/80">
                            <CheckCircle2
                              className="w-3.5 h-3.5 mt-0.5 shrink-0"
                              style={{ color: "var(--accent-color)" }}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      style={MONO}
                      className="pt-2 text-[10px] text-muted-foreground flex items-center gap-1.5 border-t border-border/60"
                    >
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <span>Penawaran ini berlaku eksklusif hingga: {validUntil}</span>
                    </div>
                  </div>

                  {/* Tombol Aksi Klien (CTA) */}
                  <div className="space-y-3 pt-2 text-center">
                    <button
                      type="button"
                      style={MONO}
                      className="w-full sm:w-auto px-7 py-3 rounded-xl bg-foreground text-background text-xs font-bold shadow-md hover:opacity-90 transition-opacity"
                    >
                      Jadwalkan Diskusi Teknis &amp; Demo Eksklusif &rarr;
                    </button>
                    <p className="text-[11px] text-muted-foreground">
                      Atau hubungi tim engineering kami langsung melalui surel balasan ini.
                    </p>
                  </div>

                  {/* Signature Resmi Tim BlankOn */}
                  <div className="pt-6 border-t border-border space-y-2 text-xs">
                    <p className="font-semibold text-foreground">
                      Hormat Kami,
                    </p>
                    <div>
                      <p className="font-bold text-foreground">Tim Kemitraan Strategis &amp; Solusi Rekayasa</p>
                      <p className="text-muted-foreground text-[11px]">PT BlankOn Digital Tech Indonesia</p>
                    </div>
                    <div style={MONO} className="text-[10px] text-muted-foreground pt-1 space-y-0.5">
                      <p>&ldquo;We Together, Deploy The Future&rdquo;</p>
                      <p>Website: www.blankon.tech &bull; Email: partnership@blankon.tech</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: RIWAYAT PENGIRIMAN & LOG KAMPANYE */}
        {/* ========================================================================= */}
        {activeTab === "logs" && (
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 style={HEADING} className="text-base font-bold text-foreground">
                  Riwayat Pengiriman Email Penawaran
                </h2>
                <p className="text-xs text-muted-foreground">
                  Daftar kampanye promosi layanan yang telah dikirimkan kepada klien dan prospek.
                </p>
              </div>

              <span style={MONO} className="text-xs text-muted-foreground">
                Total {logs.length} pengiriman tercatat
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr
                    style={MONO}
                    className="border-b border-border text-muted-foreground text-[11px] uppercase"
                  >
                    <th className="pb-3 font-semibold">Klien Penerima</th>
                    <th className="pb-3 font-semibold">Layanan yang Ditawarkan</th>
                    <th className="pb-3 font-semibold">Subjek Email</th>
                    <th className="pb-3 font-semibold">Nilai Penawaran</th>
                    <th className="pb-3 font-semibold">Waktu Kirim</th>
                    <th className="pb-3 font-semibold">Status Respon</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-muted/40 transition-colors">
                      <td className="py-3.5">
                        <p className="font-bold text-foreground">{log.recipientCompany}</p>
                        <p style={MONO} className="text-[11px] text-muted-foreground">
                          {log.picName} ({log.recipientEmail})
                        </p>
                      </td>
                      <td className="py-3.5">
                        <span className="font-medium text-foreground">{log.serviceTitle}</span>
                        <span
                          style={{ ...MONO, color: "var(--accent-color)" }}
                          className="block text-[10px] font-semibold mt-0.5"
                        >
                          {log.discountBadge}
                        </span>
                      </td>
                      <td style={MONO} className="py-3.5 text-muted-foreground max-w-xs truncate">
                        {log.subject}
                      </td>
                      <td style={MONO} className="py-3.5 font-bold text-foreground">
                        {log.offerPrice}
                      </td>
                      <td style={MONO} className="py-3.5 text-muted-foreground text-[11px]">
                        {log.sentAt}
                      </td>
                      <td className="py-3.5">
                        <span
                          style={MONO}
                          className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${
                            log.status === "RESPONDED"
                              ? "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
                              : log.status === "OPENED"
                              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                              : "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
                          }`}
                        >
                          {log.status === "RESPONDED"
                            ? "Dibalas / Lanjut"
                            : log.status === "OPENED"
                            ? `Dibuka (${log.openCount}x)`
                            : "Terkirim"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </ImsLayout>
  );
}
