import type { LearningFocusItem, SkillCategory } from "./types";

/**
 * ============================================================================
 * SKILLS & LEARNING CONFIGURATION — AFFAN MANGI L
 * ============================================================================
 * Stages are configurable ("foundational" | "developing" | "practical" | "exploring")
 * to communicate honest capability levels without invented percentage bars.
 * ============================================================================
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    code: "01",
    title: {
      en: "Programming",
      id: "Pemrograman",
    },
    description: {
      en: "Core languages used for developer tools, automation bots, backend concepts, and algorithmic problem solving.",
      id: "Bahasa pemrograman inti yang digunakan untuk developer tooling, bot otomatisasi, konsep backend, dan pemecahan masalah algoritmik.",
    },
    items: [
      {
        id: "typescript-javascript",
        name: { en: "TypeScript & JavaScript (Node.js)", id: "TypeScript & JavaScript (Node.js)" },
        stage: "practical",
        note: {
          en: "Applied in shipping a multi-tenant Next.js/NestJS WiFi management platform, a Node.js Telegram automation bot, and a VS Code extension.",
          id: "Diterapkan langsung dalam membangun platform SaaS WiFi Next.js/NestJS, bot otomatisasi Telegram Node.js, dan ekstensi VS Code.",
        },
        relatedProjectSlugs: [
          "waste-image-classification-efficientnet",
          "smart-wifi-management-system",
          "algorithm-learning-platform",
          "telu-pseudocode-extension",
          "photo-sorter-telegram-bot",
          "affan-personal-portfolio",
        ],
      },
      {
        id: "golang",
        name: { en: "Golang", id: "Golang" },
        stage: "developing",
        note: {
          en: "Used alongside Telkom University algorithmic coursework, Go pseudocode mapping, and backend system exploration.",
          id: "Digunakan sejalan dengan pembelajaran algoritma Telkom University, pemetaan pseudocode ke Go, dan eksplorasi sistem backend.",
        },
        relatedProjectSlugs: ["telu-pseudocode-extension"],
      },
      {
        id: "cpp",
        name: { en: "C++", id: "C++" },
        stage: "practical",
        note: {
          en: "Applied in a pure C++17 pointer-based Multi Linked List & recursive BST capstone plus a 108-test C++17 Struktur Data reference library covering Pointer/ADT, SLL, DLL, CLL, MLL, Stack, Queue, Priority Queue, BST, Graph & Topological Sort.",
          id: "Diterapkan pada proyek C++17 murni Multi Linked List & BST rekursif serta pustaka referensi C++17 Struktur Data dengan 108 unit test mencakup Pointer/ADT, SLL, DLL, CLL, MLL, Stack, Queue, Priority Queue, BST, Graph & Topological Sort.",
        },
        relatedProjectSlugs: ["volunteer-management-cpp", "algorithm-learning-platform"],
      },
      {
        id: "python",
        name: { en: "Python", id: "Python" },
        stage: "practical",
        note: {
          en: "Applied in 1st-place FORTRAN 2026 EfficientNet-B0 computer vision training (PyTorch, ONNX, Gradio) and an Olist e-commerce Root Cause Analysis pipeline (Pandas, NumPy, SciPy).",
          id: "Diterapkan pada pelatihan visi komputer EfficientNet-B0 Juara 1 FORTRAN 2026 (PyTorch, ONNX, Gradio) serta pipeline Root Cause Analysis e-commerce Olist (Pandas, NumPy, SciPy).",
        },
        relatedProjectSlugs: ["waste-image-classification-efficientnet", "sales-data-analysis"],
      },
      {
        id: "vibe-coding",
        name: {
          en: "Vibe Coding (AI-Assisted Development)",
          id: "Vibe Coding (Pengembangan Berbantuan AI)",
        },
        stage: "practical",
        note: {
          en: "Rapidly prototyping, iterating, and shipping software with AI coding agents—paired with structured prompting, code review, typechecking, and automated verification.",
          id: "Merancang prototipe, beriterasi cepat, dan merilis perangkat lunak bersama AI coding agent—dipadukan dengan prompting terstruktur, code review, typecheck, dan verifikasi pengujian.",
        },
        relatedProjectSlugs: ["smart-wifi-management-system", "affan-personal-portfolio", "photo-sorter-telegram-bot"],
      },
    ],
  },
  {
    id: "database",
    code: "02",
    title: {
      en: "Database",
      id: "Basis Data",
    },
    description: {
      en: "Relational modeling, structured querying, and reliable data storage fundamentals.",
      id: "Pemodelan relasional, kueri terstruktur, dan dasar penyimpanan data yang andal.",
    },
    items: [
      {
        id: "postgresql-mysql",
        name: { en: "PostgreSQL & MySQL (Prisma)", id: "PostgreSQL & MySQL (Prisma)" },
        stage: "practical",
        note: {
          en: "Multi-tenant relational schema design (13 tables), atomic transactions, indexing, and Prisma ORM migrations.",
          id: "Perancangan skema relasional multi-tenant (13 tabel), transaksi atomik, indexing, dan migrasi Prisma ORM.",
        },
        relatedProjectSlugs: ["smart-wifi-management-system"],
      },
      {
        id: "sql",
        name: { en: "SQL", id: "SQL" },
        stage: "developing",
        note: {
          en: "Querying, filtering, joins, and structured aggregations for operational and analytical use.",
          id: "Penulisan kueri, penyaringan, join, dan agregasi terstruktur untuk kebutuhan operasional maupun analitis.",
        },
        relatedProjectSlugs: ["sales-data-analysis", "smart-wifi-management-system"],
      },
    ],
  },
  {
    id: "data-analysis",
    code: "03",
    title: {
      en: "Data Analysis & Applied AI",
      id: "Analisis Data & AI Terapan",
    },
    description: {
      en: "Turning raw data and images into validated insights and browser-ready models using statistical reasoning and deep learning.",
      id: "Mengubah data mentah dan citra menjadi wawasan tervalidasi serta model siap pakai lewat penalaran statistik dan deep learning.",
    },
    items: [
      {
        id: "pytorch-cv",
        name: { en: "PyTorch, Computer Vision & ONNX", id: "PyTorch, Computer Vision & ONNX" },
        stage: "practical",
        note: {
          en: "Two-stage EfficientNet-B0 transfer learning, leakage-free dataset auditing, TTA, and live client-side ONNX Runtime Web deployment (1st Place FORTRAN 2026).",
          id: "Transfer learning EfficientNet-B0 dua tahap, audit dataset anti-bocor, TTA, serta deploy ONNX Runtime Web langsung di browser (Juara 1 FORTRAN 2026).",
        },
        relatedProjectSlugs: ["waste-image-classification-efficientnet"],
      },
      {
        id: "statistics",
        name: { en: "Statistics", id: "Statistika" },
        stage: "practical",
        note: {
          en: "Applied Welch's t-test, Mann-Whitney U, Pearson/Spearman correlations, Chi-Square tests, RFM, and volume-vs-price decomposition on 99.4K real e-commerce orders.",
          id: "Menerapkan Welch's t-test, Mann-Whitney U, korelasi Pearson/Spearman, uji Chi-Square, RFM, dan dekomposisi volume vs harga pada 99,4 ribu pesanan nyata.",
        },
        relatedProjectSlugs: ["sales-data-analysis"],
      },
      {
        id: "r-lang",
        name: { en: "R", id: "R" },
        stage: "foundational",
        note: {
          en: "Statistical computing and exploratory analysis for structured datasets.",
          id: "Komputasi statistik dan analisis eksploratif untuk kumpulan data terstruktur.",
        },
        relatedProjectSlugs: ["sales-data-analysis"],
      },
      {
        id: "excel",
        name: { en: "Excel", id: "Excel" },
        stage: "practical",
        note: {
          en: "Data cleaning, structured tables, formulas, and clear reporting layouts.",
          id: "Pembersihan data, tabel terstruktur, formula, serta tata letak pelaporan yang rapi.",
        },
        relatedProjectSlugs: ["sales-data-analysis"],
      },
    ],
  },
  {
    id: "web-development",
    code: "04",
    title: {
      en: "Web Development",
      id: "Pengembangan Web",
    },
    description: {
      en: "Building clean, responsive interfaces and approachable interactive workflows with clear visual hierarchy.",
      id: "Membangun antarmuka bersih, responsif, dan alur interaktif yang nyaman digunakan dengan hierarki visual jelas.",
    },
    items: [
      {
        id: "frontend",
        name: { en: "Frontend Development", id: "Pengembangan Frontend" },
        stage: "developing",
        note: {
          en: "Implementing responsive layouts, interactive components, and modern Next.js / TypeScript web pages.",
          id: "Mengimplementasikan tata letak responsif, komponen interaktif, dan halaman web Next.js / TypeScript modern.",
        },
        relatedProjectSlugs: ["waste-image-classification-efficientnet", "algorithm-learning-platform", "affan-personal-portfolio", "smart-wifi-management-system"],
      },
      {
        id: "ui-ux",
        name: { en: "UI/UX", id: "UI/UX" },
        stage: "developing",
        note: {
          en: "Structuring intuitive user flows, progressive disclosure in interactive menus, and clear information hierarchy.",
          id: "Menyusun alur pengguna yang intuitif, progressive disclosure pada menu interaktif, dan hierarki informasi yang jelas.",
        },
        relatedProjectSlugs: ["affan-personal-portfolio", "algorithm-learning-platform", "photo-sorter-telegram-bot", "telu-pseudocode-extension"],
      },
      {
        id: "web-design",
        name: { en: "Web Design", id: "Desain Web" },
        stage: "developing",
        note: {
          en: "Typography, spacing, contrast, and minimalist layout systems for modern digital products.",
          id: "Tipografi, ritme ruang, kontras, dan sistem tata letak minimalis untuk produk digital modern.",
        },
        relatedProjectSlugs: ["waste-image-classification-efficientnet", "algorithm-learning-platform", "affan-personal-portfolio", "smart-wifi-management-system"],
      },
    ],
  },
  {
    id: "professional",
    code: "05",
    title: {
      en: "Professional",
      id: "Profesional",
    },
    description: {
      en: "Analytical habits, leadership practice, and interpersonal strengths honed across HIMAMIRA, HIPMI, and team projects.",
      id: "Kebiasaan analitis, praktik kepemimpinan, dan kemampuan interpersonal yang diasah melalui HIMAMIRA, HIPMI, serta kerja tim proyek.",
    },
    items: [
      {
        id: "analytical-thinking",
        name: { en: "Analytical Thinking", id: "Pemikiran Analitis" },
        stage: "practical",
        note: {
          en: "Decomposing open-ended technical and operational challenges into structured components before building.",
          id: "Mengurai tantangan teknis maupun operasional menjadi komponen terstruktur sebelum membangun solusi.",
        },
        relatedProjectSlugs: ["waste-image-classification-efficientnet", "volunteer-management-cpp", "photo-sorter-telegram-bot", "sales-data-analysis", "algorithm-learning-platform"],
      },
      {
        id: "problem-solving",
        name: { en: "Problem Solving", id: "Pemecahan Masalah" },
        stage: "practical",
        note: {
          en: "Solving real constraints—such as zero-disk cloud photo sorting and syntax-grammar edge cases—methodically.",
          id: "Menyelesaikan kendala nyata—seperti sortir foto cloud tanpa disk lokal dan kasus tepi syntax grammar—secara metodis.",
        },
        relatedProjectSlugs: ["waste-image-classification-efficientnet", "smart-wifi-management-system", "volunteer-management-cpp", "photo-sorter-telegram-bot", "telu-pseudocode-extension"],
      },
      {
        id: "communication",
        name: { en: "Communication", id: "Komunikasi" },
        stage: "practical",
        note: {
          en: "Practiced directly as HIMAMIRA Public Relations member, Head of Sponsorship Division, and HIPMI member.",
          id: "Diasah langsung sebagai Anggota Humas HIMAMIRA, Ketua Divisi Sponsorship, dan anggota HIPMI.",
        },
        relatedProjectSlugs: ["waste-image-classification-efficientnet", "telu-pseudocode-extension", "volunteer-management-cpp"],
      },
      {
        id: "collaboration",
        name: { en: "Collaboration", id: "Kolaborasi" },
        stage: "practical",
        note: {
          en: "Shipping software in a 3-person Git/PR workflow alongside coordinating campus organizational teams.",
          id: "Membangun perangkat lunak dalam alur kerja Git/PR tim 3 orang sekaligus berkoordinasi dalam organisasi kampus.",
        },
        relatedProjectSlugs: ["waste-image-classification-efficientnet", "telu-pseudocode-extension", "volunteer-management-cpp"],
      },
    ],
  },
];

export const currentlyLearning: LearningFocusItem[] = [
  {
    id: "advanced-sql",
    name: { en: "Advanced SQL", id: "SQL Lanjutan" },
    focus: {
      en: "Window functions, CTEs, query optimization, and analytical modeling.",
      id: "Window functions, CTE, optimasi kueri, dan pemodelan analitis.",
    },
  },
  {
    id: "backend-development",
    name: { en: "Backend Development", id: "Pengembangan Backend" },
    focus: {
      en: "Clean API architecture, authentication flows, queues, and database reliability.",
      id: "Arsitektur API bersih, alur autentikasi, antrean kerja, dan keandalan basis data.",
    },
  },
  {
    id: "data-analytics",
    name: { en: "Data Analytics", id: "Analisis Data" },
    focus: {
      en: "Structured exploratory workflows, hypothesis testing, and business storytelling.",
      id: "Alur eksplorasi terstruktur, pengujian hipotesis, dan penyajian wawasan bisnis.",
    },
  },
  {
    id: "software-engineering",
    name: { en: "Software Engineering", id: "Rekayasa Perangkat Lunak" },
    focus: {
      en: "Maintainable architecture, Git/PR workflows, testing discipline, and documentation.",
      id: "Arsitektur mudah dirawat, alur kerja Git/PR, disiplin pengujian, dan dokumentasi.",
    },
  },
  {
    id: "artificial-intelligence",
    name: { en: "Artificial Intelligence", id: "Kecerdasan Buatan (AI)" },
    focus: {
      en: "Core concepts, practical applications, and responsible integration into software.",
      id: "Konsep dasar, penerapan praktis, dan integrasi bertanggung jawab ke dalam perangkat lunak.",
    },
  },
];
