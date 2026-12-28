import type { AchievementCertificate } from "./types";

/**
 * ============================================================================
 * VERIFIED ACHIEVEMENTS, CERTIFICATES & PROOF OF WORK — AFFAN MANGI L
 * ============================================================================
 * To display scanned certificate images later, drop images into
 * `public/images/certificates/` and set `certificateImage: "/images/certificates/..."`.
 * ============================================================================
 */
export const achievements: AchievementCertificate[] = [
  {
    id: "fortran-2026-top1",
    badge: {
      en: "1st Place · Award",
      id: "Juara 1 · Prestasi",
    },
    title: {
      en: "1st Place (TOP 1 Mini Paper) — FORTRAN 2026",
      id: "Juara 1 (TOP 1 Mini Paper) — FORTRAN 2026",
    },
    issuer: {
      en: "School of Computing, Telkom University (Group 14 · DSIS Track)",
      id: "Fakultas Informatika, Telkom University (Kelompok 14 · Bidang DSIS)",
    },
    period: "2026",
    highlightMetric: {
      en: "98.5% 4-Bin Accuracy · +39.2 pts RealWaste Gain",
      id: "Akurasi 4 Tempat Sampah 98,5% · +39,2 Poin Sampah Nyata",
    },
    summary: {
      en: "Two-stage EfficientNet-B0 waste image classifier running live in-browser via ONNX Runtime Web.",
      id: "Klasifikasi citra sampah EfficientNet-B0 dua tahap yang berjalan live langsung di browser via ONNX Runtime Web.",
    },
    // Drop certificate image into public/images/certificates/fortran-2026.jpg and set path below
    certificateImage: null,
    proofUrl: "https://avain22.github.io/klasifikasi-citra-sampah-efficientnet-b0/",
    proofLabel: {
      en: "Try Live AI Demo",
      id: "Coba Demo AI Live",
    },
    secondaryUrl: "https://github.com/avain22/klasifikasi-citra-sampah-efficientnet-b0",
    secondaryLabel: {
      en: "GitHub Repo",
      id: "Repo GitHub",
    },
  },
  {
    id: "smart-wifi-saas-proof",
    badge: {
      en: "Full-Stack Proof",
      id: "Bukti Full-Stack",
    },
    title: {
      en: "Multi-Tenant Smart WiFi SaaS & MikroTik Engine",
      id: "SaaS Smart WiFi Multi-Tenant & Integrasi MikroTik",
    },
    issuer: {
      en: "Next.js 16 · NestJS 12 · Prisma 7 / PostgreSQL · AES-256-GCM",
      id: "Next.js 16 · NestJS 12 · Prisma 7 / PostgreSQL · AES-256-GCM",
    },
    period: "2026",
    highlightMetric: {
      en: "19/19 E2E Tests · 136 ms Benchmark (100 Devices)",
      id: "19/19 Uji E2E Lulus · 136 ms (100 Perangkat)",
    },
    summary: {
      en: "5-role RBAC, atomic voucher redemption, printable PDF cards, Captive Portal, and real-time SSE.",
      id: "RBAC 5 peran, voucher atomik, kartu PDF siap cetak, Captive Portal bermerek, dan monitoring SSE real-time.",
    },
    certificateImage: null,
    proofUrl: "https://avain22.github.io/sistem-manajemen-wifi-cerdas/",
    proofLabel: {
      en: "Open Live Demo",
      id: "Buka Demo Live",
    },
    secondaryUrl: "https://github.com/avain22/sistem-manajemen-wifi-cerdas",
    secondaryLabel: {
      en: "GitHub Repo",
      id: "Repo GitHub",
    },
  },
  {
    id: "olist-rca-proof",
    badge: {
      en: "Data Analytics Proof",
      id: "Bukti Analisis Data",
    },
    title: {
      en: "Olist E-Commerce Sales Decline — Root Cause Analysis",
      id: "Root Cause Analysis Penurunan Penjualan Olist",
    },
    issuer: {
      en: "Python · Pandas · SciPy · Interactive SVG Dashboard",
      id: "Python · Pandas · SciPy · Dashboard SVG Interaktif",
    },
    period: "2026",
    highlightMetric: {
      en: "99,441 Orders Audited · R$ 16.01M GMV",
      id: "99.441 Pesanan Diaudit · GMV R$ 16,01 Juta",
    },
    summary: {
      en: "Statistical hypothesis testing (Welch t, Chi-Square, RFM) paired with a What-If Recovery Simulator.",
      id: "Uji hipotesis statistik (Welch t, Chi-Square, RFM) dilengkapi simulator pemulihan pendapatan interaktif.",
    },
    certificateImage: null,
    proofUrl: "https://avain22.github.io/analisis-data-penjualan/",
    proofLabel: {
      en: "Open Dashboard",
      id: "Buka Dashboard",
    },
    secondaryUrl: "https://github.com/avain22/analisis-data-penjualan",
    secondaryLabel: {
      en: "GitHub Repo",
      id: "Repo GitHub",
    },
  },
];
