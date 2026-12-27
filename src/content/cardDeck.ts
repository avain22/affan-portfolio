import type { Locale } from "@/i18n/config";
import { getProjectBySlug } from "./projects";

export type CardSide = "left" | "right";

export interface DynamicCardFace {
  id: string;
  step: string;
  eyebrow: string;
  headline: string;
  subline: string;
  highlights: string[];
  footerLeft: string;
  footerRight: string;
  accentHex: string;
  glowHex: string;
  showPhoto?: boolean;
}

type LocalizedCardDef = {
  id: string;
  step: string;
  accentHex: string;
  glowHex: string;
  showPhoto?: boolean;
  en: Omit<DynamicCardFace, "id" | "step" | "accentHex" | "glowHex" | "showPhoto">;
  idLocale: Omit<DynamicCardFace, "id" | "step" | "accentHex" | "glowHex" | "showPhoto">;
};

const staticCardDefs: Record<string, LocalizedCardDef> = {
  "home-hero": {
    id: "home-hero",
    step: "01 / 05",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    showPhoto: true,
    en: {
      eyebrow: "IDENTITY // PORTRAIT",
      headline: "AFFAN.",
      subline: "Affan Mangi L · Telkom University '25",
      highlights: ["Building Ideas Into Digital Solutions", "Beyond Code, Building Impact."],
      footerLeft: "STATUS: OPEN",
      footerRight: "BANDUNG, ID",
    },
    idLocale: {
      eyebrow: "IDENTITAS // POTRET",
      headline: "AFFAN.",
      subline: "Affan Mangi L · Telkom University '25",
      highlights: ["Mengubah Ide Menjadi Solusi Digital", "Melampaui Kode, Membangun Dampak."],
      footerLeft: "STATUS: TERBUKA",
      footerRight: "BANDUNG, ID",
    },
  },
  "home-pillars": {
    id: "home-pillars",
    step: "02 / 05",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "CORE FOCUS // PILLARS",
      headline: "HOW I BUILD",
      subline: "Structured engineering meets clear analysis.",
      highlights: ["01 · Software Engineering", "02 · Analytical Thinking", "03 · Continuous Growth"],
      footerLeft: "MINDSET",
      footerRight: "CLARITY FIRST",
    },
    idLocale: {
      eyebrow: "FOKUS UTAMA // PILAR",
      headline: "CARA SAYA",
      subline: "Rekayasa terstruktur & analisis yang jernih.",
      highlights: ["01 · Rekayasa Software", "02 · Pemikiran Analitis", "03 · Tumbuh Berkelanjutan"],
      footerLeft: "POLA PIKIR",
      footerRight: "TERUKUR",
    },
  },
  "home-projects": {
    id: "home-projects",
    step: "03 / 05",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "SELECTED WORK // PRJ",
      headline: "PROJECTS",
      subline: "Shipped builds & honest concept stages.",
      highlights: ["Tel-U Pseudocode Ext", "Photo Sorter Tele Bot", "Data, WiFi & Algo"],
      footerLeft: "5 INITIATIVES",
      footerRight: "VERIFIED",
    },
    idLocale: {
      eyebrow: "INISIATIF PILIHAN // PRJ",
      headline: "PROYEK",
      subline: "Karya nyata & konsep yang transparan.",
      highlights: ["Ekstensi Tel-U Pseudo", "Bot Tele Sortir Foto", "Data, WiFi & Algo"],
      footerLeft: "5 INISIATIF",
      footerRight: "TERVERIFIKASI",
    },
  },
  "home-explore": {
    id: "home-explore",
    step: "04 / 05",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "PORTFOLIO MAP // INDEX",
      headline: "EXPLORE",
      subline: "Navigate the complete personal profile.",
      highlights: ["About & Philosophy", "Skills & Tech Stack", "Experience & Journey"],
      footerLeft: "BILINGUAL",
      footerRight: "EN · ID",
    },
    idLocale: {
      eyebrow: "PETA PORTOFOLIO // INDEKS",
      headline: "JELAJAHI",
      subline: "Telusuri profil lengkap secara terstruktur.",
      highlights: ["Tentang & Filosofi", "Keahlian & Teknologi", "Pengalaman & Perjalanan"],
      footerLeft: "DWIBAHASA",
      footerRight: "EN · ID",
    },
  },
  "home-contact": {
    id: "home-contact",
    step: "05 / 05",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "CONNECT // COLLABORATE",
      headline: "LET'S TALK",
      subline: "Open for internships & meaningful projects.",
      highlights: ["Internship Roles", "Tech Collaboration", "Direct Message & Email"],
      footerLeft: "BANDUNG, ID",
      footerRight: "READY TO BUILD",
    },
    idLocale: {
      eyebrow: "TERHUBUNG // KOLABORASI",
      headline: "DISKUSI",
      subline: "Terbuka untuk magang & kolaborasi proyek.",
      highlights: ["Peluang Magang", "Kolaborasi Teknologi", "Pesan & Email Langsung"],
      footerLeft: "BANDUNG, ID",
      footerRight: "SIAP BERKARYA",
    },
  },

  // ABOUT PAGE SECTIONS
  "about-intro": {
    id: "about-intro",
    step: "01 / 03",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    showPhoto: true,
    en: {
      eyebrow: "ABOUT // PORTRAIT",
      headline: "AFFAN.",
      subline: "Affan Mangi L · Telkom University '25",
      highlights: ["Informatics · Batch 2025", "Location: Bandung, ID"],
      footerLeft: "PERSONAL BRAND",
      footerRight: "ABOUT ME",
    },
    idLocale: {
      eyebrow: "TENTANG // POTRET",
      headline: "AFFAN.",
      subline: "Affan Mangi L · Telkom University '25",
      highlights: ["Informatika · Angkatan 25", "Lokasi: Bandung, ID"],
      footerLeft: "PERSONAL BRAND",
      footerRight: "TENTANG SAYA",
    },
  },
  "about-focus": {
    id: "about-focus",
    step: "02 / 03",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "ABOUT // PHILOSOPHY",
      headline: "DIRECTION",
      subline: "Learn continuously. Think critically.",
      highlights: ["Backend & Software Dev", "Data Analytics & SQL", "Clean Code & Testing"],
      footerLeft: "CURRENT FOCUS",
      footerRight: "BUILD IMPACT",
    },
    idLocale: {
      eyebrow: "TENTANG // FILOSOFI",
      headline: "ARAH FOKUS",
      subline: "Belajar terus-menerus. Berpikir kritis.",
      highlights: ["Backend & Software Dev", "Analisis Data & SQL", "Kode Bersih & Pengujian"],
      footerLeft: "FOKUS SAAT INI",
      footerRight: "BANGUN DAMPAK",
    },
  },
  "about-journey": {
    id: "about-journey",
    step: "03 / 03",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "ABOUT // TIMELINE",
      headline: "2025 → 2026+",
      subline: "Step-by-step growth in technology.",
      highlights: ["2025 · Foundations", "2026 · Software & Data", "2026+ · Real Impact"],
      footerLeft: "MILESTONES",
      footerRight: "CONTINUOUS",
    },
    idLocale: {
      eyebrow: "TENTANG // LINIMASA",
      headline: "2025 → 2026+",
      subline: "Langkah nyata bertumbuh di teknologi.",
      highlights: ["2025 · Fondasi Dasar", "2026 · Software & Data", "2026+ · Dampak Nyata"],
      footerLeft: "TONGGAK",
      footerRight: "BERKELANJUTAN",
    },
  },

  // PROJECTS PAGE SECTIONS
  "projects-header": {
    id: "projects-header",
    step: "01 / 02",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "PROJECTS // DIRECTORY",
      headline: "SHOWCASE",
      subline: "Completed builds & transparent concepts.",
      highlights: ["VS Code Ext (Completed)", "Telegram Bot (Completed)", "Data, WiFi & Algo Plans"],
      footerLeft: "5 PROJECTS",
      footerRight: "VERIFIED STAGES",
    },
    idLocale: {
      eyebrow: "PROYEK // DIREKTORI",
      headline: "KATALOG",
      subline: "Karya selesai & konsep secara transparan.",
      highlights: ["Ekstensi VS Code (Selesai)", "Bot Telegram (Selesai)", "Konsep Data, WiFi & Algo"],
      footerLeft: "5 PROYEK",
      footerRight: "TAHAP JUJUR",
    },
  },
  "projects-grid": {
    id: "projects-grid",
    step: "02 / 02",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "PROJECTS // CASE STUDIES",
      headline: "DEEP DIVES",
      subline: "Click any card for full 11-part breakdown.",
      highlights: ["Problem & Objectives", "Technical Approach", "Stack & Lessons Learned"],
      footerLeft: "CLICK TO OPEN",
      footerRight: "FULL DETAILS",
    },
    idLocale: {
      eyebrow: "PROYEK // STUDI KASUS",
      headline: "DETAIL",
      subline: "Klik kartu proyek untuk detail lengkap.",
      highlights: ["Masalah & Tujuan", "Pendekatan Teknis", "Stack & Pembelajaran"],
      footerLeft: "KLIK UNTUK BUKA",
      footerRight: "STUDI KASUS",
    },
  },

  // SKILLS PAGE SECTIONS (3 balanced alternating sections)
  "skills-core": {
    id: "skills-core",
    step: "01 / 03",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "SKILLS // CORE TECH",
      headline: "CODE & DATA",
      subline: "Programming languages & relational databases.",
      highlights: ["TypeScript · Node · Go", "C++ · Python · SQL", "Linked to Real Builds"],
      footerLeft: "FOUNDATIONS",
      footerRight: "PROJECT-LINKED",
    },
    idLocale: {
      eyebrow: "KEAHLIAN // INTI",
      headline: "KODE & DATA",
      subline: "Bahasa pemrograman & basis data relasional.",
      highlights: ["TypeScript · Node · Go", "C++ · Python · SQL", "Tertaut Karya Nyata"],
      footerLeft: "FONDASI",
      footerRight: "TERTAUT PROYEK",
    },
  },
  "skills-data-web": {
    id: "skills-data-web",
    step: "02 / 03",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "SKILLS // ANALYTICS & WEB",
      headline: "WEB & LOGIC",
      subline: "Data analysis, UI/UX, and analytical habits.",
      highlights: ["R · Excel · Statistics", "Frontend · UI/UX Design", "Analytical Problem Solving"],
      footerLeft: "5 DOMAINS",
      footerRight: "PRACTICAL",
    },
    idLocale: {
      eyebrow: "KEAHLIAN // ANALISIS & WEB",
      headline: "WEB & LOGIKA",
      subline: "Analisis data, UI/UX, dan kebiasaan analitis.",
      highlights: ["R · Excel · Statistika", "Frontend · Desain UI/UX", "Pemikiran Analitis"],
      footerLeft: "5 BIDANG",
      footerRight: "PRAKTIS",
    },
  },
  "skills-learning": {
    id: "skills-learning",
    step: "03 / 03",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "SKILLS // ACTIVE GROWTH",
      headline: "LEARNING",
      subline: "Disciplines actively studied right now.",
      highlights: ["Advanced SQL & Backend", "Data Analytics & SE", "Artificial Intelligence"],
      footerLeft: "ALWAYS GROWING",
      footerRight: "2026 FOCUS",
    },
    idLocale: {
      eyebrow: "KEAHLIAN // PERTUMBUHAN",
      headline: "BELAJAR",
      subline: "Bidang yang sedang aktif didalami saat ini.",
      highlights: ["SQL Lanjutan & Backend", "Analisis Data & RPL", "Kecerdasan Buatan (AI)"],
      footerLeft: "TERUS BERTUMBUH",
      footerRight: "FOKUS 2026",
    },
  },

  // EXPERIENCE PAGE SECTIONS
  "experience-top": {
    id: "experience-top",
    step: "01 / 02",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "EXPERIENCE // LEADERSHIP",
      headline: "HIMAMIRA",
      subline: "Sponsorship leadership & public relations.",
      highlights: ["Head of Sponsorship (2026)", "Public Relations (Oct 2025)", "Telkom University"],
      footerLeft: "CAMPUS ORG",
      footerRight: "LEADERSHIP",
    },
    idLocale: {
      eyebrow: "PENGALAMAN // ORGANISASI",
      headline: "HIMAMIRA",
      subline: "Kepemimpinan sponsorship & humas kampus.",
      highlights: ["Ketua Divisi Sponsor (2026)", "Anggota Humas (Okt 2025)", "Telkom University"],
      footerLeft: "ORGANISASI",
      footerRight: "KEPEMIMPINAN",
    },
  },
  "experience-collab": {
    id: "experience-collab",
    step: "02 / 02",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "EXPERIENCE // GROWTH",
      headline: "TEAM & HIPMI",
      subline: "Collaborative engineering & leadership study.",
      highlights: ["Tel-U Pseudocode 3-Dev Team", "HIPMI Leadership Member", "Communication & Mindset"],
      footerLeft: "4 ENTRIES",
      footerRight: "VERIFIED",
    },
    idLocale: {
      eyebrow: "PENGALAMAN // KOLABORASI",
      headline: "TIM & HIPMI",
      subline: "Kolaborasi software & pembelajaran leadership.",
      highlights: ["Tim 3 Orang Tel-U Pseudo", "Anggota HIPMI · Leadership", "Komunikasi & Pola Pikir"],
      footerLeft: "4 ENTRI",
      footerRight: "TERVERIFIKASI",
    },
  },

  // JOURNEY PAGE SECTIONS
  "journey-2025": {
    id: "journey-2025",
    step: "01 / 03",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "JOURNEY // 2025",
      headline: "FOUNDATION",
      subline: "Beginning Informatics & core logic.",
      highlights: ["Informatics Journey", "Programming Fundamentals", "Algorithms & Logic"],
      footerLeft: "PHASE 01–02",
      footerRight: "2025",
    },
    idLocale: {
      eyebrow: "PERJALANAN // 2025",
      headline: "FONDASI",
      subline: "Memulai Informatika & logika pemrograman.",
      highlights: ["Awal Informatika", "Dasar Pemrograman", "Algoritma & Logika"],
      footerLeft: "FASE 01–02",
      footerRight: "2025",
    },
  },
  "journey-2026": {
    id: "journey-2026",
    step: "02 / 03",
    accentHex: "#38BDF8",
    glowHex: "#93C5FD",
    en: {
      eyebrow: "JOURNEY // 2026",
      headline: "EXPANSION",
      subline: "Moving into software systems & data.",
      highlights: ["Software Development", "Data Analytics & SQL", "Golang · Python · R"],
      footerLeft: "PHASE 03–04",
      footerRight: "2026",
    },
    idLocale: {
      eyebrow: "PERJALANAN // 2026",
      headline: "EKSPANSI",
      subline: "Mendalami sistem perangkat lunak & data.",
      highlights: ["Pengembangan Software", "Analisis Data & SQL", "Golang · Python · R"],
      footerLeft: "FASE 03–04",
      footerRight: "2026",
    },
  },
  "journey-onward": {
    id: "journey-onward",
    step: "03 / 03",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "JOURNEY // 2026 ONWARD",
      headline: "IMPACT",
      subline: "Turning ideas into real engineering work.",
      highlights: ["Documented Projects", "Professional Readiness", "Open Collaboration"],
      footerLeft: "PHASE 05",
      footerRight: "ONWARD",
    },
    idLocale: {
      eyebrow: "PERJALANAN // 2026+",
      headline: "DAMPAK",
      subline: "Mewujudkan ide menjadi karya nyata.",
      highlights: ["Proyek Terdokumentasi", "Kesiapan Profesional", "Kolaborasi Terbuka"],
      footerLeft: "FASE 05",
      footerRight: "BERLANJUT",
    },
  },

  // CONTACT PAGE
  "contact-main": {
    id: "contact-main",
    step: "01 / 01",
    accentHex: "#3B82F6",
    glowHex: "#38BDF8",
    en: {
      eyebrow: "CONTACT // DIRECT",
      headline: "CONNECT",
      subline: "Have an idea, role, or project in mind?",
      highlights: ["Validated Contact API", "GitHub · LinkedIn · Email", "Bandung, Indonesia"],
      footerLeft: "RESPONSE READY",
      footerRight: "LET'S BUILD",
    },
    idLocale: {
      eyebrow: "KONTAK // LANGSUNG",
      headline: "HUBUNGI",
      subline: "Punya ide, peluang, atau proyek bersama?",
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
          eyebrow:
            locale === "id"
              ? `PRJ ${project.number} // ARSITEKTUR`
              : `PRJ ${project.number} // BLUEPRINT`,
          headline: locale === "id" ? "PENDEKATAN" : "APPROACH",
          subline: title,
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
        eyebrow: `PRJ ${project.number} // ${project.category.replace("-", " ").toUpperCase()}`,
        headline: title.length > 16 ? `${title.slice(0, 15)}…` : title.toUpperCase(),
        subline: project.shortDescription[locale],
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

  const clean = pathname.replace(/^\/(en|id)/, "") || "/";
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
