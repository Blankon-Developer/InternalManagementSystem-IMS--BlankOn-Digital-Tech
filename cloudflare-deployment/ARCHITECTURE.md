# Arsitektur Multi-Repo ke Satu Domain (www.blankon.tech)
**Platform:** Cloudflare Pages + Cloudflare Edge Worker + Cloudflare Zero Trust  
**Framework:** Next.js (App Router / Static Export)

---

## 1. Ringkasan Eksekutif & Jawaban Arsitektur

> **Pertanyaan:** Apakah 1 domain (`www.blankon.tech`) bisa digunakan untuk 2 platform Cloudflare Pages dari 2 repositori berbeda (Root `/` untuk User dan `/internal` untuk Internal IMS)?

**Jawab: BISA 100%.**
Pendekatan ini dikenal sebagai **Multi-Project Edge Routing / Reverse Proxy at Edge**. Dengan arsitektur ini:
- **Repo 1 (Public User Site)**: Dideploy ke Cloudflare Pages (`blankon-public.pages.dev`).
- **Repo 2 (Internal Management System)**: Dideploy ke Cloudflare Pages terpisah (`blankon-ims.pages.dev`).
- **Domain Utama (`www.blankon.tech`)**: Dikendalikan oleh **Cloudflare Edge Worker Gateway** atau **Cloudflare Origin Rules / Zero Trust**.

---

## 2. Diagram Alur Arsitektur (Edge Reverse Proxy)

```
                       User / Karyawan Browser
                                  │
                                  ▼
                    https://www.blankon.tech
                                  │
                                  ▼
                    ┌───────────────────────────┐
                    │  Cloudflare Edge Gateway  │
                    │      (Worker / Access)    │
                    └─────────────┬─────────────┘
                                  │
               ┌──────────────────┴──────────────────┐
               │                                     │
      Path: /* (Selain /internal)             Path: /internal/*
               │                                     │
               ▼                                     ▼
┌─────────────────────────────┐       ┌─────────────────────────────┐
│ Cloudflare Pages: User Site │       │ 🔒 Proteksi Pre-Load Check  │
│ (blankon-public.pages.dev)  │       │ (Zero Trust / Cookie Auth)  │
└─────────────────────────────┘       └──────────────┬──────────────┘
                                                     │
                                       ┌─────────────┴─────────────┐
                                       │ Lolos?                    │
                                      No                          Yes
                                       │                           │
                                       ▼                           ▼
                             Redirect /login         ┌───────────────────────────┐
                                                     │ Cloudflare Pages: IMS     │
                                                     │ (blankon-ims.pages.dev)   │
                                                     │ basePath: /internal       │
                                                     └───────────────────────────┘
```

---

## 3. Komponen Kunci Teknis

### A. Konfigurasi Next.js Repo Internal (`next.config.ts`)
Agar routing dan aset statis (`_next/static/...`) tidak bertabrakan dengan Repo User di domain yang sama, Repo Internal wajib menyertakan:

```typescript
// next.config.ts (Repo Internal IMS)
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Wajib: Semua routes dan aset otomatis diawali /internal
  basePath: "/internal",
  trailingSlash: true,
  output: "export", // Jika menggunakan Cloudflare Pages static export
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

**Mengapa ini krusial?**
1. Tanpa `basePath: "/internal"`, Next.js internal akan memuat JavaScript dari `www.blankon.tech/_next/static/...`, yang mana Cloudflare akan mengirimi JS dari Repo Public User, menyebabkan error 404 atau hydration mismatch!
2. Dengan `basePath: "/internal"`, bundle internal dimuat dari `www.blankon.tech/internal/_next/static/...`, sehingga routing Edge Worker langsung mengenali dan mengarahkannya ke Pages Internal secara akurat.

---

### B. Proteksi Sebelum Aplikasi Dimuat (Pre-Load Authentication)

User meminta: *"Sistem autentikasi: Proteksi sebelum aplikasi dimuat."*

Jika autentikasi hanya dilakukan di React/Next.js Client Side (`useEffect` atau `useLayoutEffect`), file bundle JavaScript dan HTML internal tetap terkirim ke browser sebelum halaman me-redirect. Ini adalah celah keamanan bagi sistem internal enterprise.

Solusinya adalah **Proteksi di Edge (Sebelum menyentuh origin / server)**:

#### Opsi 1: Cloudflare Zero Trust (Access) — *Sangat Direkomendasikan (Native & Zero-Code)*
1. Buka dashboard Cloudflare -> **Zero Trust** -> **Access** -> **Applications**.
2. Klik **Add an Application** -> Pilih **Self-hosted**.
3. Atur:
   - **Application name:** `BlankOn IMS`
   - **Application domain:** `www.blankon.tech`
   - **Path:** `/internal*`
4. Buat Policy:
   - **Rule action:** `Allow`
   - **Include:** Emails ending in `@blankon.tech` (atau list email tim internal).
   - **Identity Provider:** Email One-Time PIN, Google Workspace, GitHub Org, atau SAML.
5. **Hasil:** Siapa pun yang membuka `www.blankon.tech/internal` akan dicegat langsung oleh Cloudflare Edge. Hanya orang berizin yang bisa melewati firewall Cloudflare untuk mengunduh HTML/JS dashboard internal.

#### Opsi 2: Edge Worker Auth Guard (Custom Script)
Gunakan file `cloudflare-deployment/gateway-worker.js`. Worker ini memverifikasi cookie session (`blankon_ims_session`) atau token JWT di edge:
- Jika tidak valid dan mengakses rute selain `/internal/login` -> Worker me-return status `302 Redirect` ke `/internal/login/`.
- File dashboard tidak pernah dikirim ke browser sebelum otentikasi lolos.

---

### C. Fallback SPA (Single Page Application)
Untuk static export di Cloudflare Pages, routing dinamis client-side membutuhkan konfigurasi fallback agar tidak menghasilkan 404 saat user me-refresh halaman:

1. Buat file `public/_redirects` di Repo Internal:
   ```text
   /internal/*  /internal/index.html  200
   ```
2. Cloudflare Pages otomatis mengenali file `_redirects` ini saat deployment.

---

## 4. Langkah-Langkah Deployment

### Langkah 1: Deploy Repo Internal ke Cloudflare Pages
1. Push repo ini ke GitHub (misal repo: `BlankOn-Internal-Management-System`).
2. Masuk ke **Cloudflare Dashboard** -> **Workers & Pages** -> **Create application** -> **Pages** -> **Connect to Git**.
3. Pilih repo dan atur build settings:
   - **Framework preset:** `Next.js (Static HTML Export)`
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Environment variables:** Tambahkan jika ada.
4. Pages akan ter-deploy ke domain bawaan: `blankon-ims.pages.dev`.

### Langkah 2: Deploy Cloudflare Gateway Worker
1. Masuk ke folder `cloudflare-deployment/`:
   ```bash
   cd cloudflare-deployment
   npm install -g wrangler
   wrangler login
   wrangler deploy
   ```
2. Di Cloudflare Dashboard -> Domain `blankon.tech` -> **Workers Routes**:
   - Tambahkan route: `www.blankon.tech/*` -> arahkan ke worker `blankon-gateway-router`.
   - Tambahkan route: `blankon.tech/*` -> arahkan ke worker `blankon-gateway-router`.

3. Selesai! Sekarang:
   - `www.blankon.tech/` membuka Repo User.
   - `www.blankon.tech/internal` membuka Repo Internal IMS yang terproteksi.

---

## 5. Arsitektur SuperTokens & Cloudflare D1 Database (Strict Pre-Provisioning)

Sistem ini menggunakan kombinasi **SuperTokens Third-Party OAuth Engine** dan **Cloudflare D1 Database** untuk menjamin **tidak ada registrasi akun mandiri (No-Self Registration)**:

```
[ Karyawan ]
     │
     ▼
[ Pilih OAuth: Google / GitHub / Microsoft / SSO ]
     │
     ▼
[ SuperTokens Handshake ]
     │
     ▼ (Email & Profile Diperoleh)
[ Cloudflare D1 Pre-Sign-In Hook ]
     │
     ├─── Query: SELECT * FROM employees WHERE email = ? AND status = 'ACTIVE'
     │
     ├─── [TIDAK DITEMUKAN] ──► ❌ ABORT LOGIN & Catat Audit Log
     │                           "Akun belum didaftarkan oleh Pengelola Sistem"
     │
     └─── [DITEMUKAN] ────────► ✅ SET ROLE DARI D1 & TERBITKAN SESI
                                 (Super Admin / Tech Lead / PM / Dev)
```

### Langkah Setup Cloudflare D1 via Wrangler CLI:
```bash
# 1. Buat Database D1 di Cloudflare
npx wrangler d1 create blankon_ims_d1

# 2. Jalankan Skema Tabel
npx wrangler d1 execute blankon_ims_d1 --file=./d1/schema.sql

# 3. Masukkan Data Seed Awal (Akun & Role Pre-Provisioned)
npx wrangler d1 execute blankon_ims_d1 --file=./d1/seed.sql

# 4. Bind database_id yang didapat ke wrangler.toml
```

