export interface ServicePackage {
  id: string;
  title: string;
  category: "Edge & Cloud" | "Mobile & Web" | "AI & Otomasi" | "Blockchain & Web3" | "Custom";
  tagline: string;
  discountBadge: string;
  originalPrice: string;
  offerPrice: string;
  timeline: string;
  features: string[];
  defaultSubject: string;
  introMessage: string;
}

export interface PromotionRecipient {
  company: string;
  picName: string;
  email: string;
  segment: "Korporat Enterprise" | "Startup & Fintech" | "Institusi / Kampus" | "Klien Prospek Baru";
}

export interface SentPromotionLog {
  id: string;
  recipientCompany: string;
  recipientEmail: string;
  picName: string;
  serviceTitle: string;
  subject: string;
  offerPrice: string;
  discountBadge: string;
  sentAt: string;
  status: "DELIVERED" | "OPENED" | "RESPONDED";
  openCount: number;
}

export const BLANKON_SERVICES: ServicePackage[] = [
  {
    id: "pkg-edge-cloud",
    title: "Modernisasi Arsitektur Cloud & Cloudflare Edge",
    category: "Edge & Cloud",
    tagline: "Infrastruktur latensi ultra-rendah (<15ms) dengan proteksi Zero Trust dan zero-downtime dual-repo gateway.",
    discountBadge: "Diskon 20% Sprint Q4",
    originalPrice: "Rp 120.000.000",
    offerPrice: "Rp 96.000.000",
    timeline: "3 - 4 Minggu Pengerjaan",
    features: [
      "Implementasi Cloudflare Worker Edge Gateway (Routing Multi-Repo)",
      "Proteksi Keamanan Perimeter Zero Trust & TLS 1.3 Strict",
      "Optimasi Static Caching CDN dengan rasio hit > 90%",
      "Setup CI/CD Pipeline Otomatis dengan Cloudflare Pages",
      "Audit Keamanan Infrastruktur & Garansi SLA 99.99%",
    ],
    defaultSubject: "Penawaran Eksklusif: Modernisasi Infrastruktur Edge & Cloudflare Arsitektur",
    introMessage: "Kami dari tim engineering BlankOn Digital Tech melihat potensi peningkatan efisiensi dan kecepatan akses platform digital perusahaan Anda.",
  },
  {
    id: "pkg-fullstack-app",
    title: "Pengembangan Aplikasi Mobile & Web Full-Stack",
    category: "Mobile & Web",
    tagline: "Aplikasi mobile lintas platform (iOS & Android) dan web Next.js performa tinggi untuk skalabilitas bisnis.",
    discountBadge: "Paket Bundling Hemat 25%",
    originalPrice: "Rp 180.000.000",
    offerPrice: "Rp 135.000.000",
    timeline: "6 - 8 Minggu Sprint",
    features: [
      "Aplikasi Mobile React Native / Flutter (iOS & Android)",
      "Web Portal Modern berbasis Next.js 15 & Tailwind CSS",
      "Desain Antarmuka Eksklusif UI/UX dengan Figma Design System",
      "Backend REST / gRPC dengan Database Terdistribusi",
      "Gratis Pemeliharaan (Maintenance & Bug Fix) 3 Bulan Paska Peluncuran",
    ],
    defaultSubject: "Akselerasi Produk Digital: Penawaran Pengembangan Mobile & Web Enterprise",
    introMessage: "Tingkatkan traksi dan kepuasan pengguna Anda dengan aplikasi berkecepatan tinggi yang dirancang sesuai standar teknologi mutakhir.",
  },
  {
    id: "pkg-ai-automation",
    title: "Integrasi AI Assistant & Otomasi Sistem Bisnis",
    category: "AI & Otomasi",
    tagline: "Otomatisasi alur kerja operasional perusahaan dengan integrasi Large Language Models (LLM) dan agen AI cerdas.",
    discountBadge: "Bonus 1 Bulan Pemeliharaan AI",
    originalPrice: "Rp 95.000.000",
    offerPrice: "Rp 78.000.000",
    timeline: "2 - 3 Minggu Pengerjaan",
    features: [
      "Integrasi LLM Khusus dengan Basis Pengetahuan Internal Perusahaan (RAG)",
      "Chatbot Layanan Pelanggan Pintar 24/7 Multi-Kanal",
      "Otomasi Ekstraksi Dokumen & Sinkronisasi Data Operasional",
      "Dashboard Monitoring Token, Latensi, dan Jejak Audit Penggunaan AI",
      "Privasi Data Terjamin: Tidak Digunakan untuk Melatih Model Publik",
    ],
    defaultSubject: "Solusi Otomasi Operasional: Transformasi Efisiensi Bisnis dengan AI Terintegrasi",
    introMessage: "Hemat ratusan jam kerja tim Anda setiap bulannya melalui implementasi solusi otomasi cerdas yang terintegrasi langsung dengan database perusahaan.",
  },
  {
    id: "pkg-web3-blockchain",
    title: "Rekayasa Smart Contract, Web3 & Audit Keamanan",
    category: "Blockchain & Web3",
    tagline: "Pengembangan protokol desentralisasi, tokenomics, dan audit keamanan smart contract berstandar global.",
    discountBadge: "Gratis Audit Gas Optimization",
    originalPrice: "$18,000",
    offerPrice: "$14,500",
    timeline: "4 Minggu Pengerjaan",
    features: [
      "Pengembangan Smart Contract Solidity / Rust (EVM & Solana)",
      "Web3 DApp Portal dengan Ethers.js / Wagmi & WalletConnect",
      "Audit Keamanan Formal & Optimasi Konsumsi Gas",
      "Desentralisasi Indexer dengan TheGraph / Subgraph",
      "Integrasi Oracles Chainlink untuk Verifikasi Data Real-Time",
    ],
    defaultSubject: "Kemitraan Teknis Web3: Solusi Smart Contract & Audit Keamanan Protokol",
    introMessage: "Pastikan ekosistem blockchain dan smart contract Anda memiliki ketahanan keamanan tinggi terhadap eksploitasi dan efisiensi gas optimal.",
  },
];

export const INITIAL_RECIPIENTS: PromotionRecipient[] = [
  {
    company: "PT Sprint Asia Technology",
    picName: "Budi Santoso",
    email: "budi.s@sprintasia.net",
    segment: "Korporat Enterprise",
  },
  {
    company: "Rive Labs Global",
    picName: "Alexander K.",
    email: "alex@rivelabs.io",
    segment: "Startup & Fintech",
  },
  {
    company: "PT Owna Digital Indonesia",
    picName: "Maya Kartika",
    email: "maya@ownafarm.id",
    segment: "Korporat Enterprise",
  },
  {
    company: "Universitas PGRI Adi Buana",
    picName: "Dr. Hendrawan",
    email: "it@unipasby.ac.id",
    segment: "Institusi / Kampus",
  },
  {
    company: "Creon Media Studio",
    picName: "Dennis Pratama",
    email: "dennis@creonmedia.co.id",
    segment: "Klien Prospek Baru",
  },
];

export const INITIAL_LOGS: SentPromotionLog[] = [
  {
    id: "promo-log-01",
    recipientCompany: "PT Sprint Asia Technology",
    recipientEmail: "budi.s@sprintasia.net",
    picName: "Budi Santoso",
    serviceTitle: "Modernisasi Arsitektur Cloud & Cloudflare Edge",
    subject: "Penawaran Khusus: Optimasi Latensi Gateway & Arsitektur Edge",
    offerPrice: "Rp 96.000.000",
    discountBadge: "Diskon 20% Sprint Q4",
    sentAt: "14 Okt 2026, 10:15 WIB",
    status: "OPENED",
    openCount: 3,
  },
  {
    id: "promo-log-02",
    recipientCompany: "Rive Labs Global",
    recipientEmail: "alex@rivelabs.io",
    picName: "Alexander K.",
    serviceTitle: "Rekayasa Smart Contract, Web3 & Audit Keamanan",
    subject: "Penawaran Teknis: Smart Contract Gas Optimization & Audit",
    offerPrice: "$14,500",
    discountBadge: "Gratis Audit Gas",
    sentAt: "13 Okt 2026, 14:30 WIB",
    status: "RESPONDED",
    openCount: 5,
  },
  {
    id: "promo-log-03",
    recipientCompany: "Universitas PGRI Adi Buana",
    recipientEmail: "it@unipasby.ac.id",
    picName: "Dr. Hendrawan",
    serviceTitle: "Integrasi AI Assistant & Otomasi Sistem Bisnis",
    subject: "Proposal Penawaran: Asisten Cerdas Akademik & Otomasi Kampus",
    offerPrice: "Rp 78.000.000",
    discountBadge: "Bonus 1 Bulan Pemeliharaan",
    sentAt: "11 Okt 2026, 09:00 WIB",
    status: "DELIVERED",
    openCount: 1,
  },
];

const STORAGE_KEY = "blankon_ims_promotions_logs";

export const promotionStore = {
  getLogs: (): SentPromotionLog[] => {
    if (typeof window === "undefined") return INITIAL_LOGS;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Gagal membaca promotion logs:", e);
    }
    return INITIAL_LOGS;
  },

  addLog: (log: Omit<SentPromotionLog, "id" | "sentAt" | "status" | "openCount">): SentPromotionLog => {
    const current = promotionStore.getLogs();
    const now = new Date();
    const formattedDate = `${now.getDate()} ${
      ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Ags", "Sep", "Okt", "Nov", "Des"][now.getMonth()]
    } ${now.getFullYear()}, ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")} WIB`;

    const newEntry: SentPromotionLog = {
      ...log,
      id: `promo-log-${Date.now().toString().slice(-5)}`,
      sentAt: formattedDate,
      status: "DELIVERED",
      openCount: 0,
    };

    const updated = [newEntry, ...current];
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error("Gagal menyimpan promotion log:", e);
      }
    }
    return newEntry;
  },
};
