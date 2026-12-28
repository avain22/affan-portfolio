import type { JourneyMilestone } from "./types";

/**
 * ============================================================================
 * PERSONAL DEVELOPMENT JOURNEY TIMELINE — AFFAN MANGI L
 * Editable milestones structured for bilingual rendering on /journey.
 * ============================================================================
 */
export const journeyMilestones: JourneyMilestone[] = [
  {
    id: "2025-informatics-start",
    year: "2025",
    phase: {
      en: "Phase 01 — Foundation",
      id: "Fase 01 — Fondasi",
    },
    title: {
      en: "Beginning Informatics at Telkom University ('25)",
      id: "Memulai Studi Informatika di Telkom University ('25)",
    },
    description: {
      en: "Started my Informatics degree in Bandung with deep curiosity about how software works beneath the surface, while joining HIMAMIRA Public Relations (Oct 2025) and HIPMI to develop communication and leadership.",
      id: "Memulai studi Informatika di Bandung dengan rasa ingin tahu kuat mengenai cara kerja perangkat lunak, sekaligus bergabung di Divisi Humas HIMAMIRA (Okt 2025) dan HIPMI untuk mengasah komunikasi serta kepemimpinan.",
    },
    focusTags: ["Telkom University '25", "HIMAMIRA Humas", "HIPMI"],
  },
  {
    id: "2025-programming-fundamentals",
    year: "2025",
    phase: {
      en: "Phase 02 — Core Logic",
      id: "Fase 02 — Logika Inti",
    },
    title: {
      en: "Exploring Programming Fundamentals",
      id: "Mengeksplorasi Dasar-Dasar Pemrograman",
    },
    description: {
      en: "Built core problem-solving discipline through algorithmic notation, programming fundamentals, data structures, and structured computational thinking.",
      id: "Membangun disiplin pemecahan masalah melalui notasi algoritmik, dasar pemrograman, struktur data, dan pola pikir komputasional yang terstruktur.",
    },
    focusTags: ["Algorithms", "C++", "Golang", "Problem Solving"],
  },
  {
    id: "2026-software-development",
    year: "2026",
    phase: {
      en: "Phase 03 — Shipping Real Systems",
      id: "Fase 03 — Merilis Sistem Nyata",
    },
    title: {
      en: "Full-Stack SaaS, Developer Tools, Cloud Bots & C++17 Systems",
      id: "SaaS Full-Stack, Developer Tools, Bot Cloud & Sistem C++17",
    },
    description: {
      en: "Shipped end-to-end production software: Multi-Tenant Smart WiFi SaaS (Next.js + NestJS + PostgreSQL + MikroTik), Struktur Data C++17 Interactive Visualizer (71 unit tests), C++ MLL/BST Volunteer System, Tel-U Pseudocode VS Code extension, and a zero-disk Telegram + Google Drive photo sorter bot—while leading HIMAMIRA Sponsorship Division.",
      id: "Merilis berbagai sistem perangkat lunak end-to-end: Multi-Tenant Smart WiFi SaaS (Next.js + NestJS + PostgreSQL + MikroTik), Visualizer Interaktif Struktur Data C++17 (71 unit test), Sistem Relawan C++ MLL/BST, ekstensi VS Code Tel-U Pseudocode, dan bot Telegram sortir foto langsung di Google Drive—sekaligus memimpin Divisi Sponsorship HIMAMIRA.",
    },
    focusTags: ["Next.js & NestJS", "C++17 & DSA", "VS Code & Bots", "HIMAMIRA Sponsorship"],
  },
  {
    id: "2026-data-analytics",
    year: "2026",
    phase: {
      en: "Phase 04 — Applied AI & Data Depth",
      id: "Fase 04 — AI Terapan & Kedalaman Data",
    },
    title: {
      en: "1st Place FORTRAN 2026 Computer Vision & E-Commerce RCA",
      id: "Juara 1 FORTRAN 2026 Computer Vision & RCA E-Commerce",
    },
    description: {
      en: "Won 1st Place (TOP 1 Mini Paper, DSIS track) at FORTRAN 2026 with a two-stage EfficientNet-B0 waste classifier deployed live in-browser via ONNX Runtime Web (98.5% 4-bin accuracy), and delivered an end-to-end statistical Root Cause Analysis on 99,441 Olist Brazilian e-commerce orders.",
      id: "Meraih Juara 1 (TOP 1 Mini Paper, Bidang DSIS) pada FORTRAN 2026 lewat klasifikasi citra sampah EfficientNet-B0 dua tahap yang berjalan live di browser via ONNX Runtime Web (akurasi 4 tempat sampah 98,5%), serta menuntaskan Root Cause Analysis statistik terhadap 99.441 pesanan e-commerce Olist Brasil.",
    },
    focusTags: ["1st Place FORTRAN '26", "PyTorch & ONNX", "Python & SciPy", "Root Cause Analysis"],
  },
  {
    id: "2026-onward-impact",
    year: "2026 ONWARD",
    phase: {
      en: "Phase 05 — Building Impact",
      id: "Fase 05 — Membangun Dampak",
    },
    title: {
      en: "Scaling Production Engineering & Industry Readiness",
      id: "Memperkuat Rekayasa Produksi & Kesiapan Industri",
    },
    description: {
      en: "With 8 completed builds and 5 live interactive web demos published on GitHub, I am focused on deepening backend reliability, applied AI systems, leadership, and contributing directly through industry internships.",
      id: "Dengan 8 karya selesai dan 5 demo web interaktif live di GitHub, fokus saya kini adalah memperdalam keandalan backend, sistem AI terapan, kepemimpinan, serta berkontribusi nyata melalui peluang magang industri.",
    },
    focusTags: ["8 Shipped Builds", "5 Live Demos", "Internship Ready"],
  },
];
