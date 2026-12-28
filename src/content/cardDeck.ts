import type { Locale } from "@/i18n/config";
import { getProjectBySlug } from "./projects";

export type CardSide = "left" | "right";

export type CardLayoutVariant =
  | "portrait"
  | "bento"
  | "terminal"
  | "matrix"
  | "timeline"
  | "pass";

export interface CardBentoTile {
  label: string;
  value: string;
}

export interface CardTerminalRow {
  label: string;
  badge: string;
  tone?: "emerald" | "sky" | "slate";
}

export interface CardMatrixMeter {
  label: string;
  level: 1 | 2 | 3 | 4;
}

export interface CardTimelineNode {
  period: string;
  title: string;
  subtitle: string;
}

export interface CardChannelRow {
  label: string;
  value: string;
}

export interface DynamicCardFace {
  id: string;
  step: string;
  variant: CardLayoutVariant;
  eyebrow: string;
  headline: string;
  subline: string;
  highlights: string[];
  footerLeft: string;
  footerRight: string;
  accentHex: string;
  glowHex: string;
  showPhoto?: boolean;
  statusBadge?: string;
  bentoTiles?: CardBentoTile[];
  quoteText?: string;
  terminalTitle?: string;
  terminalLines?: string[];
  terminalRows?: CardTerminalRow[];
  matrixChips?: string[];
  matrixMeters?: CardMatrixMeter[];
  timelineNodes?: CardTimelineNode[];
  channelRows?: CardChannelRow[];
}

type LocalizedFaceCopy = Omit<
  DynamicCardFace,
  "id" | "step" | "variant" | "accentHex" | "glowHex" | "showPhoto"
>;

type LocalizedCardDef = {
  id: string;
  step: string;
  variant: CardLayoutVariant;
  accentHex: string;
  glowHex: string;
  showPhoto?: boolean;
  en: LocalizedFaceCopy;
  idLocale: LocalizedFaceCopy;
};

const staticCardDefs: Record<string, LocalizedCardDef> = {
  // === HOME PAGE (5 DISTINCT LAYOUTS AS YOU SCROLL!) ===
  "home-hero": {
    id: "home-hero",
    step: "01 / 05",
    variant: "portrait",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    showPhoto: true,
    en: {
      eyebrow: "IDENTITY // PORTRAIT",
      headline: "AFFAN.",
      subline: "Affan Mangi L · Telkom University '25",
      statusBadge: "OPEN TO INTERN",
      highlights: ["Building Ideas Into Digital Solutions", "Beyond Code, Building Impact."],
      footerLeft: "STATUS: OPEN",
      footerRight: "BANDUNG, ID",
    },
    idLocale: {
      eyebrow: "IDENTITAS // POTRET",
      headline: "AFFAN.",
      subline: "Affan Mangi L · Telkom University '25",
      statusBadge: "TERBUKA MAGANG",
      highlights: ["Mengubah Ide Menjadi Solusi Digital", "Melampaui Kode, Membangun Dampak."],
      footerLeft: "STATUS: TERBUKA",
      footerRight: "BANDUNG, ID",
    },
  },
  "home-pillars": {
    id: "home-pillars",
    step: "02 / 05",
    variant: "bento",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "CORE FOCUS // PILLARS",
      headline: "HOW I BUILD",
      subline: "Structured engineering meets clear analysis.",
      bentoTiles: [
        { label: "01 · CODE", value: "Software Dev" },
        { label: "02 · DATA", value: "Analytics" },
        { label: "03 · TEAM", value: "Git & PRs" },
        { label: "04 · HABIT", value: "Growth" },
      ],
      quoteText: "Learn continuously. Think critically. Build something meaningful.",
      highlights: ["01 · Software Engineering", "02 · Analytical Thinking", "03 · Continuous Growth"],
      footerLeft: "MINDSET",
      footerRight: "CLARITY FIRST",
    },
    idLocale: {
      eyebrow: "FOKUS UTAMA // PILAR",
      headline: "CARA SAYA",
      subline: "Rekayasa terstruktur & analisis yang jernih.",
      bentoTiles: [
        { label: "01 · KODE", value: "Software Dev" },
        { label: "02 · DATA", value: "Analisis Data" },
        { label: "03 · TIM", value: "Alur Git/PR" },
        { label: "04 · FOKUS", value: "Tumbuh" },
      ],
      quoteText: "Belajar terus-menerus. Berpikir kritis. Bangun sesuatu yang bermakna.",
      highlights: ["01 · Rekayasa Software", "02 · Pemikiran Analitis", "03 · Tumbuh Berkelanjutan"],
      footerLeft: "POLA PIKIR",
      footerRight: "TERUKUR",
    },
  },
  "home-projects": {
    id: "home-projects",
    step: "03 / 05",
    variant: "terminal",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "SELECTED WORK // CODE",
      headline: "PROJECTS",
      subline: "8 completed builds across web, AI, data & C++.",
      terminalTitle: "latihan.alg → main.go",
      terminalLines: [
        "program TelUPseudo",
        "kamus  n : integer",
        "algoritma  output(n)",
      ],
      terminalRows: [
        { label: "Waste AI (1st FORTRAN)", badge: "ONNX", tone: "emerald" },
        { label: "Smart WiFi & Olist RCA", badge: "LIVE", tone: "emerald" },
        { label: "Struktur Data Visualizer", badge: "C++17", tone: "emerald" },
      ],
      highlights: ["Waste AI (1st FORTRAN '26)", "Smart WiFi & Olist RCA", "Struktur Data & C++17 Lab"],
      footerLeft: "8 INITIATIVES",
      footerRight: "8 SHIPPED",
    },
    idLocale: {
      eyebrow: "INISIATIF PILIHAN // KODE",
      headline: "PROYEK",
      subline: "8 karya nyata selesai di web, AI, data & C++.",
      terminalTitle: "latihan.alg → main.go",
      terminalLines: [
        "program TelUPseudo",
        "kamus  n : integer",
        "algoritma  output(n)",
      ],
      terminalRows: [
        { label: "Pilah Sampah (Juara 1)", badge: "ONNX", tone: "emerald" },
        { label: "WiFi Cerdas & RCA Olist", badge: "LIVE", tone: "emerald" },
        { label: "Visualizer Struktur Data", badge: "C++17", tone: "emerald" },
      ],
      highlights: ["Pilah Sampah (Juara 1)", "WiFi Cerdas & RCA Olist", "Visualizer Struktur Data C++17"],
      footerLeft: "8 INISIATIF",
      footerRight: "8 SELESAI",
    },
  },
  "home-explore": {
    id: "home-explore",
    step: "04 / 05",
    variant: "matrix",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "PORTFOLIO MAP // STACK",
      headline: "EXPLORE",
      subline: "Navigate skills, leadership & timeline.",
      matrixChips: ["TypeScript", "Node.js", "Golang", "Python", "C++", "SQL"],
      matrixMeters: [
        { label: "Software Builds", level: 3 },
        { label: "Org Leadership", level: 3 },
        { label: "Data & SQL", level: 2 },
      ],
      highlights: ["About & Philosophy", "Skills & Tech Stack", "Experience & Journey"],
      footerLeft: "BILINGUAL",
      footerRight: "EN · ID",
    },
    idLocale: {
      eyebrow: "PETA PORTOFOLIO // STACK",
      headline: "JELAJAHI",
      subline: "Telusuri keahlian, pengalaman & linimasa.",
      matrixChips: ["TypeScript", "Node.js", "Golang", "Python", "C++", "SQL"],
      matrixMeters: [
        { label: "Karya Software", level: 3 },
        { label: "Kepemimpinan", level: 3 },
        { label: "Data & SQL", level: 2 },
      ],
      highlights: ["Tentang & Filosofi", "Keahlian & Teknologi", "Pengalaman & Perjalanan"],
      footerLeft: "DWIBAHASA",
      footerRight: "EN · ID",
    },
  },
  "home-contact": {
    id: "home-contact",
    step: "05 / 05",
    variant: "pass",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "CONNECT // DIGITAL PASS",
      headline: "LET'S TALK",
      subline: "Open for internships & collaborations.",
      channelRows: [
        { label: "EMAIL", value: "affanmangi22@…" },
        { label: "GITHUB", value: "/avain22" },
        { label: "LINKEDIN", value: "Affan Mangi L" },
      ],
      highlights: ["Internship Roles", "Tech Collaboration", "Direct Message & Email"],
      footerLeft: "BANDUNG, ID",
      footerRight: "READY TO BUILD",
    },
    idLocale: {
      eyebrow: "TERHUBUNG // KARTU KONTAK",
      headline: "DISKUSI",
      subline: "Terbuka untuk magang & kolaborasi proyek.",
      channelRows: [
        { label: "EMAIL", value: "affanmangi22@…" },
        { label: "GITHUB", value: "/avain22" },
        { label: "LINKEDIN", value: "Affan Mangi L" },
      ],
      highlights: ["Peluang Magang", "Kolaborasi Teknologi", "Pesan & Email Langsung"],
      footerLeft: "BANDUNG, ID",
      footerRight: "SIAP BERKARYA",
    },
  },

  // === ABOUT PAGE (BENTO -> PHILOSOPHY -> TIMELINE) ===
  "about-intro": {
    id: "about-intro",
    step: "01 / 03",
    variant: "bento",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "ABOUT // BENTO PROFILE",
      headline: "AFFAN MANGI L",
      subline: "Informatics Student · Telkom University '25",
      bentoTiles: [
        { label: "CAMPUS", value: "Telkom Univ" },
        { label: "BATCH", value: "IF '25" },
        { label: "CITY", value: "Bandung, ID" },
        { label: "STATUS", value: "Open Intern" },
      ],
      quoteText: "Learn continuously. Think critically. Build something meaningful.",
      highlights: ["Informatics · Batch 2025", "Location: Bandung, ID"],
      footerLeft: "BENTO CARD",
      footerRight: "ABOUT ME",
    },
    idLocale: {
      eyebrow: "TENTANG // PROFIL BENTO",
      headline: "AFFAN MANGI L",
      subline: "Mahasiswa Informatika · Telkom University '25",
      bentoTiles: [
        { label: "KAMPUS", value: "Telkom Univ" },
        { label: "ANGKATAN", value: "IF '25" },
        { label: "KOTA", value: "Bandung, ID" },
        { label: "STATUS", value: "Siap Magang" },
      ],
      quoteText: "Belajar terus-menerus. Berpikir kritis. Bangun sesuatu yang bermakna.",
      highlights: ["Informatika · Angkatan 25", "Lokasi: Bandung, ID"],
      footerLeft: "KARTU BENTO",
      footerRight: "TENTANG SAYA",
    },
  },
  "about-focus": {
    id: "about-focus",
    step: "02 / 03",
    variant: "matrix",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "ABOUT // FOCUS AREAS",
      headline: "DIRECTION",
      subline: "Engineering foundations & practical habits.",
      matrixChips: ["Backend", "Dev Tools", "Cloud Bots", "SQL", "Git/PR"],
      matrixMeters: [
        { label: "Software Systems", level: 3 },
        { label: "Data & Analytics", level: 2 },
        { label: "Team Workflows", level: 3 },
      ],
      highlights: ["Backend & Software Dev", "Data Analytics & SQL", "Clean Code & Testing"],
      footerLeft: "CURRENT FOCUS",
      footerRight: "BUILD IMPACT",
    },
    idLocale: {
      eyebrow: "TENTANG // ARAH FOKUS",
      headline: "ARAH FOKUS",
      subline: "Fondasi rekayasa & kebiasaan kerja rapi.",
      matrixChips: ["Backend", "Dev Tools", "Cloud Bots", "SQL", "Git/PR"],
      matrixMeters: [
        { label: "Sistem Software", level: 3 },
        { label: "Data & Analisis", level: 2 },
        { label: "Alur Kerja Tim", level: 3 },
      ],
      highlights: ["Backend & Software Dev", "Analisis Data & SQL", "Kode Bersih & Pengujian"],
      footerLeft: "FOKUS SAAT INI",
      footerRight: "BANGUN DAMPAK",
    },
  },
  "about-journey": {
    id: "about-journey",
    step: "03 / 03",
    variant: "timeline",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "ABOUT // TIMELINE",
      headline: "2025 → 2026+",
      subline: "Step-by-step growth in technology.",
      timelineNodes: [
        { period: "2025", title: "Telkom University '25", subtitle: "Informatics · HIMAMIRA · HIPMI" },
        { period: "2026", title: "8 Completed Builds", subtitle: "1st FORTRAN '26 · SaaS · AI · C++" },
        { period: "2026+", title: "Industry Readiness", subtitle: "Software, AI & Data Impact" },
      ],
      highlights: ["2025 · Foundations", "2026 · 8 Shipped + 1st Award", "2026+ · Real Impact"],
      footerLeft: "MILESTONES",
      footerRight: "CONTINUOUS",
    },
    idLocale: {
      eyebrow: "TENTANG // LINIMASA",
      headline: "2025 → 2026+",
      subline: "Langkah nyata bertumbuh di teknologi.",
      timelineNodes: [
        { period: "2025", title: "Telkom University '25", subtitle: "Informatika · HIMAMIRA · HIPMI" },
        { period: "2026", title: "8 Karya Selesai", subtitle: "Juara 1 FORTRAN '26 · SaaS · AI" },
        { period: "2026+", title: "Siap Industri", subtitle: "Software, AI & Dampak Data" },
      ],
      highlights: ["2025 · Fondasi Dasar", "2026 · 8 Karya + Juara 1", "2026+ · Dampak Nyata"],
      footerLeft: "TONGGAK",
      footerRight: "BERKELANJUTAN",
    },
  },

  // === PROJECTS PAGE (CODE TERMINAL & SHIPPED ARCHITECTURE) ===
  "projects-header": {
    id: "projects-header",
    step: "01 / 02",
    variant: "terminal",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "PROJECTS // CODE BLUEPRINT",
      headline: "SHOWCASE",
      subline: "8 completed builds with live demos & source.",
      terminalTitle: "telu-pseudocode.alg",
      terminalLines: [
        "program TelUPseudo",
        "kamus  mode : Practice | Exam",
        "algoritma  convertToGo()",
      ],
      terminalRows: [
        { label: "Waste AI (1st FORTRAN)", badge: "ONNX", tone: "emerald" },
        { label: "WiFi SaaS, RCA & Tools", badge: "DONE", tone: "emerald" },
        { label: "Struktur Data C++17 Lab", badge: "LIVE", tone: "emerald" },
      ],
      highlights: ["8 Completed Builds", "1st Place FORTRAN 2026 AI", "5 Live Web Demos"],
      footerLeft: "8 PROJECTS",
      footerRight: "8 COMPLETED",
    },
    idLocale: {
      eyebrow: "PROYEK // BLUEPRINT KODE",
      headline: "KATALOG",
      subline: "8 karya selesai dengan demo live & kode sumber.",
      terminalTitle: "telu-pseudocode.alg",
      terminalLines: [
        "program TelUPseudo",
        "kamus  mode : Practice | Exam",
        "algoritma  convertToGo()",
      ],
      terminalRows: [
        { label: "Pilah Sampah (Juara 1)", badge: "ONNX", tone: "emerald" },
        { label: "WiFi SaaS, RCA & Bot", badge: "SELESAI", tone: "emerald" },
        { label: "Visualizer Struktur Data", badge: "LIVE", tone: "emerald" },
      ],
      highlights: ["8 Karya Selesai", "Juara 1 FORTRAN 2026 AI", "5 Demo Web Live"],
      footerLeft: "8 PROYEK",
      footerRight: "8 SELESAI",
    },
  },
  "projects-grid": {
    id: "projects-grid",
    step: "02 / 02",
    variant: "bento",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "PROJECTS // CASE STUDIES",
      headline: "DEEP DIVES",
      subline: "Every card opens an 11-part technical breakdown.",
      bentoTiles: [
        { label: "SHIPPED", value: "8 Working" },
        { label: "AWARD", value: "1st FORTRAN" },
        { label: "AI & DATA", value: "ONNX · RCA" },
        { label: "LIVE WEB", value: "GitHub Pages" },
      ],
      quoteText: "Honest engineering documentation — zero inflated metrics.",
      highlights: ["Problem & Objectives", "Technical Approach", "Stack & Lessons Learned"],
      footerLeft: "CLICK TO OPEN",
      footerRight: "CASE STUDIES",
    },
    idLocale: {
      eyebrow: "PROYEK // STUDI KASUS",
      headline: "DETAIL",
      subline: "Klik kartu proyek untuk uraian teknis lengkap.",
      bentoTiles: [
        { label: "RILIS", value: "8 Karya" },
        { label: "PRESTASI", value: "Juara 1 '26" },
        { label: "AI & DATA", value: "ONNX · RCA" },
        { label: "WEB LIVE", value: "GitHub Pages" },
      ],
      quoteText: "Dokumentasi rekayasa yang jujur — tanpa metrik buatan.",
      highlights: ["Masalah & Tujuan", "Pendekatan Teknis", "Stack & Pembelajaran"],
      footerLeft: "KLIK UNTUK BUKA",
      footerRight: "STUDI KASUS",
    },
  },

  // === SKILLS PAGE (STACK MATRIX -> ANALYTICS -> LEARNING) ===
  "skills-core": {
    id: "skills-core",
    step: "01 / 03",
    variant: "matrix",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "SKILLS // STACK MATRIX",
      headline: "CODE & DATA",
      subline: "Languages, AI-assisted coding & database foundations.",
      matrixChips: ["TypeScript", "Node.js", "Golang", "C++", "Python", "Vibe Coding", "SQL"],
      matrixMeters: [
        { label: "TS / Node / AI", level: 3 },
        { label: "Golang & SQL", level: 2 },
        { label: "Python & C++", level: 3 },
      ],
      highlights: ["TypeScript · Node · Go", "C++ · Python · Vibe Coding", "Linked to Real Builds"],
      footerLeft: "FOUNDATIONS",
      footerRight: "PROJECT-LINKED",
    },
    idLocale: {
      eyebrow: "KEAHLIAN // MATRIKS STACK",
      headline: "KODE & DATA",
      subline: "Bahasa pemrograman, AI-assisted coding & basis data.",
      matrixChips: ["TypeScript", "Node.js", "Golang", "C++", "Python", "Vibe Coding", "SQL"],
      matrixMeters: [
        { label: "TS / Node / AI", level: 3 },
        { label: "Golang & SQL", level: 2 },
        { label: "Python & C++", level: 3 },
      ],
      highlights: ["TypeScript · Node · Go", "C++ · Python · Vibe Coding", "Tertaut Karya Nyata"],
      footerLeft: "FONDASI",
      footerRight: "TERTAUT PROYEK",
    },
  },
  "skills-data-web": {
    id: "skills-data-web",
    step: "02 / 03",
    variant: "bento",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "SKILLS // AI, DATA & WEB",
      headline: "AI & WEB",
      subline: "Applied computer vision, stats & Next.js UI.",
      bentoTiles: [
        { label: "AI / CV", value: "PyTorch · ONNX" },
        { label: "DATA", value: "SciPy · Stats" },
        { label: "WEB", value: "Next.js · Nest" },
        { label: "DB", value: "Postgres · SQL" },
      ],
      quoteText: "Honest capability stages backed by 8 completed builds.",
      highlights: ["PyTorch · ONNX · Statistics", "Next.js · NestJS · PostgreSQL", "Analytical Problem Solving"],
      footerLeft: "5 DOMAINS",
      footerRight: "8 PROJECTS",
    },
    idLocale: {
      eyebrow: "KEAHLIAN // AI, DATA & WEB",
      headline: "AI & WEB",
      subline: "Computer vision terapan, statistik & web Next.js.",
      bentoTiles: [
        { label: "AI / CV", value: "PyTorch · ONNX" },
        { label: "DATA", value: "SciPy · Stats" },
        { label: "WEB", value: "Next.js · Nest" },
        { label: "DB", value: "Postgres · SQL" },
      ],
      quoteText: "Tahap penguasaan jujur yang didukung 8 karya nyata.",
      highlights: ["PyTorch · ONNX · Statistika", "Next.js · NestJS · PostgreSQL", "Pemikiran Analitis"],
      footerLeft: "5 BIDANG",
      footerRight: "8 PROYEK",
    },
  },
  "skills-learning": {
    id: "skills-learning",
    step: "03 / 03",
    variant: "terminal",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "SKILLS // ACTIVE GROWTH",
      headline: "LEARNING",
      subline: "Disciplines actively studied right now.",
      terminalTitle: "roadmap-2026.log",
      terminalLines: [
        "> mastering CTEs & query tuning",
        "> building clean Go/Node APIs",
        "> applied AI & testing discipline",
      ],
      terminalRows: [
        { label: "Advanced SQL & Backend", badge: "ACTIVE", tone: "sky" },
        { label: "Software Eng & AI", badge: "STUDY", tone: "sky" },
      ],
      highlights: ["Advanced SQL & Backend", "Data Analytics & SE", "Artificial Intelligence"],
      footerLeft: "ALWAYS GROWING",
      footerRight: "2026 FOCUS",
    },
    idLocale: {
      eyebrow: "KEAHLIAN // PERTUMBUHAN",
      headline: "BELAJAR",
      subline: "Bidang yang sedang aktif didalami saat ini.",
      terminalTitle: "roadmap-2026.log",
      terminalLines: [
        "> mendalami CTE & optimasi SQL",
        "> merancang API Go/Node bersih",
        "> AI terapan & disiplin testing",
      ],
      terminalRows: [
        { label: "SQL Lanjutan & Backend", badge: "AKTIF", tone: "sky" },
        { label: "RPL & Kecerdasan Buatan", badge: "BELAJAR", tone: "sky" },
      ],
      highlights: ["SQL Lanjutan & Backend", "Analisis Data & RPL", "Kecerdasan Buatan (AI)"],
      footerLeft: "TERUS BERTUMBUH",
      footerRight: "FOKUS 2026",
    },
  },

  // === EXPERIENCE PAGE (01 ENG TEAMS -> 02 HIPMI -> 03 HIMAMIRA) ===
  "experience-top": {
    id: "experience-top",
    step: "01 / 03",
    variant: "terminal",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "EXPERIENCE // ENG TEAMS",
      headline: "TECH TEAMS",
      subline: "Two 3-person software engineering teams.",
      terminalTitle: "team-collab.log",
      terminalLines: [
        "$ merge PR #1 #3 #6 #9 (v1.0.0)",
        "$ g++ -Wall -Wextra -> 0 warn",
        "$ integration tests: 19/19 PASS",
      ],
      terminalRows: [
        { label: "Tel-U Pseudocode Ext", badge: "v1.0", tone: "emerald" },
        { label: "C++ MLL/BST Capstone", badge: "19/19", tone: "emerald" },
      ],
      highlights: ["VS Code Extension (3-Dev)", "C++ STD Capstone (3-Dev)", "Clean Module Ownership"],
      footerLeft: "ENGINEERING",
      footerRight: "3-DEV TEAMS",
    },
    idLocale: {
      eyebrow: "PENGALAMAN // TIM TEKNIS",
      headline: "TIM TEKNIS",
      subline: "Dua kolaborasi tim engineering 3 orang.",
      terminalTitle: "team-collab.log",
      terminalLines: [
        "$ merge PR #1 #3 #6 #9 (v1.0.0)",
        "$ g++ -Wall -Wextra -> 0 warn",
        "$ uji integrasi: 19/19 LULUS",
      ],
      terminalRows: [
        { label: "Ekstensi Tel-U Pseudo", badge: "v1.0", tone: "emerald" },
        { label: "Tubes STD C++ MLL/BST", badge: "19/19", tone: "emerald" },
      ],
      highlights: ["Ekstensi VS Code (3 Orang)", "Tubes STD C++ (3 Orang)", "Pembagian Modul Rapi"],
      footerLeft: "REKAYASA",
      footerRight: "TIM 3 ORANG",
    },
  },
  "experience-hipmi": {
    id: "experience-hipmi",
    step: "02 / 03",
    variant: "bento",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "EXPERIENCE // HIPMI",
      headline: "HIPMI",
      subline: "Digital business ideation & leadership study.",
      bentoTiles: [
        { label: "IDEATION", value: "Value Prop" },
        { label: "MODEL", value: "BMC & Tech" },
        { label: "LEADERSHIP", value: "Mentoring" },
        { label: "PITCH", value: "Problem Fit" },
      ],
      quoteText: "Connecting real user problems with viable digital business concepts.",
      highlights: ["Business Concept Exploration", "Leadership & Mindset", "Cross-Field Networking"],
      footerLeft: "2 ACTIVITIES",
      footerRight: "HIPMI",
    },
    idLocale: {
      eyebrow: "PENGALAMAN // HIPMI",
      headline: "HIPMI",
      subline: "Eksplorasi ide bisnis digital & leadership.",
      bentoTiles: [
        { label: "IDE BISNIS", value: "Value Prop" },
        { label: "MODEL", value: "BMC & Tech" },
        { label: "LEADERSHIP", value: "Mentoring" },
        { label: "PITCHING", value: "Solusi Nyata" },
      ],
      quoteText: "Menghubungkan masalah nyata pengguna dengan konsep bisnis digital.",
      highlights: ["Perancangan Ide Bisnis", "Kepemimpinan & Mindset", "Jejaring Lintas Bidang"],
      footerLeft: "2 KEGIATAN",
      footerRight: "HIPMI",
    },
  },
  "experience-himamira": {
    id: "experience-himamira",
    step: "03 / 03",
    variant: "timeline",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "EXPERIENCE // CAMPUS ORG",
      headline: "HIMAMIRA",
      subline: "Sponsorship leadership & public relations.",
      timelineNodes: [
        { period: "2026 – PRESENT", title: "Head of Sponsorship", subtitle: "HIMAMIRA · Telkom Univ" },
        { period: "OCT 2025 – NOW", title: "Public Relations (Humas)", subtitle: "HIMAMIRA · Telkom Univ" },
        { period: "6 ENTRIES", title: "Tech · Business · Org", subtitle: "Balanced Growth Track" },
      ],
      highlights: ["Head of Sponsorship (2026)", "Public Relations (Oct 2025)", "Telkom University"],
      footerLeft: "6 ENTRIES",
      footerRight: "HIMAMIRA",
    },
    idLocale: {
      eyebrow: "PENGALAMAN // ORGANISASI",
      headline: "HIMAMIRA",
      subline: "Kepemimpinan sponsorship & humas kampus.",
      timelineNodes: [
        { period: "2026 – SEKARANG", title: "Ketua Divisi Sponsorship", subtitle: "HIMAMIRA · Telkom Univ" },
        { period: "OKT 2025 – KINI", title: "Anggota Divisi Humas", subtitle: "HIMAMIRA · Telkom Univ" },
        { period: "6 ENTRI", title: "Teknis · Bisnis · Org", subtitle: "Pertumbuhan Seimbang" },
      ],
      highlights: ["Ketua Divisi Sponsor (2026)", "Anggota Humas (Okt 2025)", "Telkom University"],
      footerLeft: "6 ENTRI",
      footerRight: "HIMAMIRA",
    },
  },

  // === JOURNEY PAGE (TIMELINE -> TERMINAL -> PASS) ===
  "journey-2025": {
    id: "journey-2025",
    step: "01 / 03",
    variant: "timeline",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "JOURNEY // 2025",
      headline: "FOUNDATION",
      subline: "Beginning Informatics & core logic.",
      timelineNodes: [
        { period: "2025 · P01", title: "Telkom University '25", subtitle: "Informatics Degree · Bandung" },
        { period: "OCT 2025", title: "HIMAMIRA & HIPMI", subtitle: "Public Relations & Leadership" },
        { period: "2025 · P02", title: "Core Algorithms", subtitle: "C++, Logic & Data Structures" },
      ],
      highlights: ["Informatics Journey", "Programming Fundamentals", "Algorithms & Logic"],
      footerLeft: "PHASE 01–02",
      footerRight: "2025",
    },
    idLocale: {
      eyebrow: "PERJALANAN // 2025",
      headline: "FONDASI",
      subline: "Memulai Informatika & logika pemrograman.",
      timelineNodes: [
        { period: "2025 · F01", title: "Telkom University '25", subtitle: "Studi Informatika · Bandung" },
        { period: "OKT 2025", title: "HIMAMIRA & HIPMI", subtitle: "Divisi Humas & Leadership" },
        { period: "2025 · F02", title: "Logika Algoritma", subtitle: "C++, Logika & Struktur Data" },
      ],
      highlights: ["Awal Informatika", "Dasar Pemrograman", "Algoritma & Logika"],
      footerLeft: "FASE 01–02",
      footerRight: "2025",
    },
  },
  "journey-2026": {
    id: "journey-2026",
    step: "02 / 03",
    variant: "terminal",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "JOURNEY // 2026",
      headline: "EXPANSION",
      subline: "8 shipped builds, 5 live demos & 1st FORTRAN '26.",
      terminalTitle: "milestones-2026.sh",
      terminalLines: [
        "$ win 1st FORTRAN '26 (ONNX AI)",
        "$ ship WiFi SaaS, RCA & DSA Lab",
        "$ lead HIMAMIRA sponsorship",
      ],
      terminalRows: [
        { label: "Completed Projects", badge: "8 DONE", tone: "emerald" },
        { label: "Interactive Web Demos", badge: "5 LIVE", tone: "emerald" },
      ],
      highlights: ["1st Place FORTRAN 2026 AI", "SaaS · RCA · C++17 · Dev Tools", "HIMAMIRA Sponsorship Lead"],
      footerLeft: "PHASE 03–04",
      footerRight: "2026",
    },
    idLocale: {
      eyebrow: "PERJALANAN // 2026",
      headline: "EKSPANSI",
      subline: "8 karya selesai, 5 demo live & Juara 1 FORTRAN '26.",
      terminalTitle: "milestones-2026.sh",
      terminalLines: [
        "$ juara 1 FORTRAN '26 (AI ONNX)",
        "$ rilis WiFi SaaS, RCA & Lab DSA",
        "$ pimpin sponsorship HIMAMIRA",
      ],
      terminalRows: [
        { label: "Karya Nyata Selesai", badge: "8 SELESAI", tone: "emerald" },
        { label: "Demo Web Interaktif", badge: "5 LIVE", tone: "emerald" },
      ],
      highlights: ["Juara 1 FORTRAN 2026 AI", "SaaS · RCA · C++17 · Dev Tools", "Ketua Sponsorship HIMAMIRA"],
      footerLeft: "FASE 03–04",
      footerRight: "2026",
    },
  },
  "journey-onward": {
    id: "journey-onward",
    step: "03 / 03",
    variant: "pass",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "JOURNEY // 2026 ONWARD",
      headline: "IMPACT",
      subline: "Turning ideas into real engineering work.",
      channelRows: [
        { label: "GOAL", value: "Industry Intern" },
        { label: "FOCUS", value: "Software & Data" },
        { label: "BASE", value: "Bandung, ID" },
      ],
      highlights: ["Documented Projects", "Professional Readiness", "Open Collaboration"],
      footerLeft: "PHASE 05",
      footerRight: "ONWARD",
    },
    idLocale: {
      eyebrow: "PERJALANAN // 2026+",
      headline: "DAMPAK",
      subline: "Mewujudkan ide menjadi karya nyata.",
      channelRows: [
        { label: "TARGET", value: "Magang Industri" },
        { label: "FOKUS", value: "Software & Data" },
        { label: "LOKASI", value: "Bandung, ID" },
      ],
      highlights: ["Proyek Terdokumentasi", "Kesiapan Profesional", "Kolaborasi Terbuka"],
      footerLeft: "FASE 05",
      footerRight: "BERLANJUT",
    },
  },

  // === CONTACT PAGE (EXECUTIVE DIGITAL BUSINESS PASS) ===
  "contact-main": {
    id: "contact-main",
    step: "01 / 01",
    variant: "pass",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "CONTACT // DIGITAL PASS",
      headline: "CONNECT",
      subline: "Have an idea, role, or project in mind?",
      channelRows: [
        { label: "EMAIL", value: "affanmangi22@…" },
        { label: "GITHUB", value: "/avain22" },
        { label: "LINKEDIN", value: "Affan Mangi L" },
      ],
      highlights: ["Validated Contact API", "GitHub · LinkedIn · Email", "Bandung, Indonesia"],
      footerLeft: "RESPONSE READY",
      footerRight: "LET'S BUILD",
    },
    idLocale: {
      eyebrow: "KONTAK // KARTU DIGITAL",
      headline: "HUBUNGI",
      subline: "Punya ide, peluang, atau proyek bersama?",
      channelRows: [
        { label: "EMAIL", value: "affanmangi22@…" },
        { label: "GITHUB", value: "/avain22" },
        { label: "LINKEDIN", value: "Affan Mangi L" },
      ],
      highlights: ["Form Kontak Tervalidasi", "GitHub · LinkedIn · Email", "Bandung, Indonesia"],
      footerLeft: "SIAP BERDISKUSI",
      footerRight: "MARI BERKARYA",
    },
  },
};

function toFace(def: LocalizedCardDef, locale: Locale): DynamicCardFace {
  const copy = locale === "id" ? def.idLocale : def.en;
  return {
    id: def.id,
    step: def.step,
    variant: def.variant,
    accentHex: def.accentHex,
    glowHex: def.glowHex,
    showPhoto: def.showPhoto,
    ...copy,
  };
}

export function resolveCardFace(
  sectionId: string | null,
  pathname: string,
  locale: Locale,
): DynamicCardFace {
  if (sectionId && sectionId.startsWith("project-detail:")) {
    const [, slug, phase] = sectionId.split(":");
    const project = getProjectBySlug(slug);
    if (project) {
      const title = project.title[locale];
      if (phase === "architecture") {
        return {
          id: sectionId,
          step: "02 / 02",
          variant: "matrix",
          eyebrow:
            locale === "id"
              ? `PRJ ${project.number} // ARSITEKTUR`
              : `PRJ ${project.number} // BLUEPRINT`,
          headline: locale === "id" ? "PENDEKATAN" : "APPROACH",
          subline: title,
          matrixChips: project.technologies.slice(0, 6),
          matrixMeters: [
            {
              label: locale === "id" ? "Status" : "Stage",
              level: project.status === "completed" ? 4 : 2,
            },
            {
              label: locale === "id" ? "Dokumentasi" : "Documentation",
              level: 4,
            },
          ],
          highlights: project.technologies.slice(0, 3),
          footerLeft: locale === "id" ? "TAHAP & PELAJARAN" : "STACK & LESSONS",
          footerRight: project.status.toUpperCase(),
          accentHex: "#38BDF8",
          glowHex: "#93C5FD",
        };
      }

      return {
        id: sectionId,
        step: "01 / 02",
        variant: "terminal",
        eyebrow: `PRJ ${project.number} // ${project.category.replace("-", " ").toUpperCase()}`,
        headline: title.length > 18 ? `${title.slice(0, 17)}…` : title.toUpperCase(),
        subline: project.shortDescription[locale],
        terminalTitle: `${project.slug.slice(0, 22)}`,
        terminalLines: [
          `stage: ${project.status}`,
          `stack: ${project.technologies.slice(0, 3).join(", ")}`,
          `scope: ${project.category}`,
        ],
        terminalRows: project.technologies.slice(0, 2).map((tech) => ({
          label: tech,
          badge: project.status === "completed" ? "LIVE" : "SPEC",
          tone: project.status === "completed" ? "emerald" : "sky",
        })),
        highlights: project.technologies.slice(0, 3),
        footerLeft: locale === "id" ? "STUDI KASUS" : "CASE STUDY",
        footerRight: project.status.toUpperCase(),
        accentHex: "#3B82F6",
        glowHex: "#38BDF8",
      };
    }
  }

  if (sectionId && staticCardDefs[sectionId]) {
    return toFace(staticCardDefs[sectionId], locale);
  }

  const clean = pathname.replace(/^\/(en|id)/, "").replace(/\/+$/, "") || "/";
  if (clean.startsWith("/projects/")) {
    const slug = clean.replace("/projects/", "").split("/")[0];
    return resolveCardFace(`project-detail:${slug}:overview`, pathname, locale);
  }
  if (clean.startsWith("/about")) return toFace(staticCardDefs["about-intro"], locale);
  if (clean.startsWith("/projects")) return toFace(staticCardDefs["projects-header"], locale);
  if (clean.startsWith("/skills")) return toFace(staticCardDefs["skills-core"], locale);
  if (clean.startsWith("/experience")) return toFace(staticCardDefs["experience-top"], locale);
  if (clean.startsWith("/journey")) return toFace(staticCardDefs["journey-2025"], locale);
  if (clean.startsWith("/contact")) return toFace(staticCardDefs["contact-main"], locale);

  return toFace(staticCardDefs["home-hero"], locale);
}
