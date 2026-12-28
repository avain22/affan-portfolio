import type { ExperienceEntry } from "./types";

/**
 * ============================================================================
 * EXPERIENCE & ORGANIZATIONAL LEADERSHIP — AFFAN MANGI L
 * ============================================================================
 * Ordered intentionally for technical & internship reviewers:
 * 1. Engineering Teams (Tel-U Pseudocode VS Code Ext + C++ Data Structures Capstone)
 * 2. HIPMI (Business Ideation & Concept Exploration + Leadership & Entrepreneurship)
 * 3. HIMAMIRA (Head of Sponsorship Division + Public Relations Member)
 *
 * To add official organization logos & social links later, drop PNG/SVG files into
 * `public/images/orgs/` and update `logo` and `organizationUrl` below.
 * ============================================================================
 */
export const experiences: ExperienceEntry[] = [
  // === SECTION 1: ENGINEERING TEAMS (TIM TEKNIS) ===
  {
    id: "telu-pseudocode-team",
    organization: "Tel-U Pseudocode (Go Edition)",
    organizationUrl: "https://github.com/wildanpanjii/pseudotelyu",
    logo: null,
    badgeCode: "VSC",
    position: {
      en: "Grammar & Declarative Language Contributor (3-Person Team)",
      id: "Kontributor Grammar & Bahasa Deklaratif (Tim 3 Orang)",
    },
    period: {
      en: "2026",
      id: "2026",
    },
    isPlaceholder: false,
    summary: {
      en: "Co-built a VS Code extension for Telkom University algorithmic notation (.alg) and Go conversion in a 3-developer team.",
      id: "Turut membangun ekstensi VS Code untuk notasi algoritmik Telkom University (.alg) dan konversi ke Go bersama tim 3 orang.",
    },
    impactHighlights: {
      en: ["Shipped Release v1.0.0", "4 Merged PRs (#1, #3, #6, #9)", "TextMate Grammar & Snippets"],
      id: ["Rilis Versi v1.0.0", "4 PR Di-Merge (#1, #3, #6, #9)", "TextMate Grammar & Snippets"],
    },
    responsibilities: {
      en: [
        "Owned the declarative language layer: TextMate syntax grammar (.alg), Markdown code-block injection, snippets, and language configuration.",
        "Worked under Git branch discipline (dev + feature branches), peer pull-request reviews, and multi-round QA audits.",
      ],
      id: [
        "Bertanggung jawab atas lapisan bahasa deklaratif: TextMate syntax grammar (.alg), injeksi blok kode Markdown, snippets, dan konfigurasi bahasa.",
        "Bekerja dengan disiplin alur Git (branch dev & fitur), ulasan pull request bersama rekan tim, serta audit QA berulang.",
      ],
    },
    contributions: {
      en: [
        "Authored syntax highlighting rules, streamlined code snippets, and extension iconography.",
        "Resolved QA audit edge cases around Markdown fence highlighting and Enter-key comment indentation across merged PRs (#1, #3, #6, #9).",
      ],
      id: [
        "Menyusun aturan pewarnaan sintaks, menyederhanakan code snippets, serta integrasi ikon ekstensi.",
        "Menyelesaikan temuan audit QA terkait highlighting Markdown fence dan indentasi komentar saat menekan Enter melalui PR yang di-merge (#1, #3, #6, #9).",
      ],
    },
    achievements: {
      en: [
        "Delivered release v1.0.0 together with teammates covering Practice/Exam modes, linter diagnostics, and Go scaffolding.",
        "Practiced clean module ownership that minimized merge conflicts across parallel development.",
      ],
      id: [
        "Menyelesaikan rilis v1.0.0 bersama tim yang mencakup mode Practice/Exam, linter diagnostik, dan kerangka konversi Go.",
        "Menerapkan pemisahan modul kerja yang bersih sehingga meminimalkan konflik saat pengembangan paralel.",
      ],
    },
    images: [],
  },
  {
    id: "tubes-std-capstone",
    organization: "Data Structures Capstone (Group dikici) · Telkom University",
    organizationUrl: "https://github.com/nrj123k/tubes-std-relawan-kegiatan-sosial",
    logo: null,
    badgeCode: "C++",
    position: {
      en: "Application Features, Validation & Integration Developer (3-Person Team)",
      id: "Pengembang Fitur Aplikasi, Validasi & Integrasi (Tim 3 Orang)",
    },
    period: {
      en: "2026",
      id: "2026",
    },
    isPlaceholder: false,
    summary: {
      en: "Built the features, calendar/leap-year validation, and break-free menu integration for a pure C++17 MLL-01 & BST volunteer system.",
      id: "Membangun fitur aplikasi, validasi kalender/kabisat, dan integrasi menu tanpa break pada sistem relawan C++17 MLL-01 & BST.",
    },
    impactHighlights: {
      en: ["19/19 Integration Tests Pass", "0 Warnings (-Wall -Wextra)", "Zero STL · Zero break"],
      id: ["19/19 Uji Integrasi Lulus", "0 Warning (-Wall -Wextra)", "Tanpa STL · Tanpa break"],
    },
    responsibilities: {
      en: [
        "Owned the Topic 6 application feature layer: volunteer registration with quota & schedule-conflict checks, skill-matched volunteer recommendations, top-hours leaderboard, and BST date-range integration.",
        "Built 3 advisory features: appreciation certificate printing, synchronized MLL-to-BST cancellation alerts (preventing dangling pointers), and STL-free location summaries using look-back pointers.",
        "Designed the modular main menu and entity submenus (main.cpp) controlled strictly via boolean flags with zero break/continue statements and full dynamic memory cleanup.",
      ],
      id: [
        "Bertanggung jawab atas lapisan fitur khusus Topik 6: pendaftaran relawan dengan validasi kuota & bentrok jadwal, rekomendasi relawan berkeahlian, peringkat total jam kontribusi, serta integrasi pencarian rentang tanggal BST.",
        "Membangun 3 fitur saran opsional: cetak sertifikat apresiasi relawan, notifikasi pembatalan tersinkron MLL–BST (anti dangling pointer), dan rekap kegiatan per lokasi tanpa STL dengan teknik look-back pointer.",
        "Merancang antarmuka menu utama dan submenu per entitas (main.cpp) berbasis flag boolean tanpa pernyataan break/continue serta pembersihan memori dinamis menyeluruh.",
      ],
    },
    contributions: {
      en: [
        "Implemented crash-proof getline input validation (calendar date & leap-year checks, numeric bounds, non-empty trimming, and duplicate ID/code re-prompting).",
        "Built fixed-width ASCII volunteer tables (tampilTabelRelawan & cetakKolom) without <iomanip>, displaying live activity counts and auto-refreshing after new entries.",
        "Integrated cleanly atop teammates' MLL-01 and Recursive BST ADTs without altering their core data-structure modules (verified on GitHub commit 0bc9388).",
      ],
      id: [
        "Mengimplementasikan validasi input berbasis getline murni (cek kalender & tahun kabisat, batas angka 1–999, trim teks kosong, dan pengulangan otomatis ID/kode ganda).",
        "Membangun tabel ASCII relawan sejajar rapi (tampilTabelRelawan & cetakKolom) tanpa <iomanip>, menampilkan jumlah kegiatan diikuti serta tampil otomatis seusai tambah relawan.",
        "Menjaga integrasi bersih di atas modul ADT MLL-01 dan BST Rekursif milik 2 rekan tim tanpa mengganggu kode inti mereka (terverifikasi pada commit GitHub 0bc9388).",
      ],
    },
    achievements: {
      en: [
        "Compiled cleanly under strict g++ -Wall -Wextra -Wpedantic -std=c++17 with zero warnings and zero forbidden constructs.",
        "Passed 19/19 automated end-to-end integration test scenarios covering leap-year validation, quota/conflict guards, duplicate BST dates, and 2-child root deletion.",
      ],
      id: [
        "Lulus kompilasi ketat g++ -Wall -Wextra -Wpedantic -std=c++17 dengan 0 warning serta nihil penggunaan break, continue, maupun container STL.",
        "Lulus 19/19 skenario pengujian integrasi otomatis meliputi validasi tahun kabisat, pencegahan kuota/bentrok, tanggal kembar BST, dan penghapusan root 2 anak.",
      ],
    },
    images: [],
  },

  // === SECTION 2: HIPMI (IDE BISNIS & LEADERSHIP) ===
  {
    id: "hipmi-business-ideation",
    organization: "HIPMI",
    organizationUrl: null,
    logo: null,
    badgeCode: "HIPMI",
    position: {
      en: "Member — Business Ideation & Digital Concept Exploration",
      id: "Anggota — Perancangan & Eksplorasi Ide Bisnis Digital",
    },
    period: {
      en: "Active Member",
      id: "Anggota Aktif",
    },
    isPlaceholder: false,
    summary: {
      en: "Translating everyday operational problems into structured tech-enabled business models, BMC frameworks, and pitch concepts.",
      id: "Menerjemahkan masalah operasional nyata menjadi konsep bisnis berbasis teknologi, kerangka BMC, dan latihan pitching.",
    },
    impactHighlights: {
      en: ["Business Model Canvas (BMC)", "Tech-to-Business Pitching", "Problem-First Validation"],
      id: ["Business Model Canvas (BMC)", "Pitching Solusi Digital", "Validasi Masalah Nyata"],
    },
    responsibilities: {
      en: [
        "Formulate clear problem statements, target user segments, and core value propositions during business ideation discussions.",
        "Sketch lightweight Business Model Canvas (BMC) structures, operational flows, and realistic monetization options for digital service concepts.",
        "Practice structured concept pitching and iterate on ideas using critical feedback from peers and mentors.",
      ],
      id: [
        "Merumuskan pernyataan masalah (problem statement), segmen target pengguna, serta proporsi nilai (value proposition) dalam diskusi perancangan ide bisnis.",
        "Menyusun kerangka awal Business Model Canvas (BMC), alur operasional, dan skema monetisasi yang realistis bagi konsep layanan digital.",
        "Melatih pemaparan konsep (pitching) secara terstruktur serta menyempurnakan ide berdasarkan masukan kritis dari sesama anggota dan mentor.",
      ],
    },
    contributions: {
      en: [
        "Brought an Informatics & technical feasibility lens to evaluate how digital tools can streamline real-world workflows.",
        "Explored practical tech-business concepts aligned with real domain needs—such as automated event photo workflow services and duration-based WiFi access models.",
      ],
      id: [
        "Membawa sudut pandang teknis Informatika untuk menilai kelayakan implementasi digital dalam menyederhanakan alur kerja nyata.",
        "Mengeksplorasi konsep bisnis teknologi yang selaras dengan kebutuhan lapangan—seperti layanan otomatisasi alur foto acara dan model pengelolaan akses WiFi berdurasi.",
      ],
    },
    achievements: {
      en: [
        "Problem-First Validation: developed the discipline to verify real user pain points before designing technical features.",
        "Business Model Thinking: learned to map value delivery, cost structure, and sustainability alongside engineering architecture.",
        "Translating Tech to Value: sharpened the ability to communicate software ideas in clear business terms for non-technical audiences.",
      ],
      id: [
        "Validasi Berbasis Masalah: membiasakan verifikasi kebutuhan nyata pengguna sebelum merancang fitur teknis.",
        "Pola Pikir Model Bisnis: memahami pemetaan nilai, struktur biaya operasional, dan keberlanjutan di samping arsitektur teknis.",
        "Komunikasi Nilai Produk: mengasah kemampuan menerjemahkan ide perangkat lunak menjadi manfaat bisnis yang mudah dipahami audiens non-teknis.",
      ],
    },
    images: [],
  },
  {
    id: "hipmi",
    organization: "HIPMI",
    organizationUrl: null,
    logo: null,
    badgeCode: "HIPMI",
    position: {
      en: "Member — Leadership & Entrepreneurship Development",
      id: "Anggota — Pembelajaran Kepemimpinan & Kewirausahaan",
    },
    period: {
      en: "Active Member",
      id: "Anggota Aktif",
    },
    isPlaceholder: false,
    summary: {
      en: "Studying leadership foundations, decision-making mindset, and cross-disciplinary networking with peers and mentors.",
      id: "Mendalami fondasi kepemimpinan, pola pikir pengambilan keputusan, serta jejaring kewirausahaan lintas bidang.",
    },
    impactHighlights: {
      en: ["Leadership Forums", "Cross-Field Networking", "Structured Decision-Making"],
      id: ["Forum Kepemimpinan", "Jejaring Lintas Bidang", "Pengambilan Keputusan"],
    },
    responsibilities: {
      en: [
        "Participate in member forums, leadership development sessions, and cross-disciplinary entrepreneurship discussions.",
        "Engage actively with peers and mentors from diverse academic, organizational, and business backgrounds.",
      ],
      id: [
        "Mengikuti forum anggota, sesi pengembangan kepemimpinan, dan diskusi kewirausahaan lintas bidang.",
        "Berinteraksi aktif bersama rekan sejawat dan mentor dari beragam latar belakang akademik, organisasi, maupun bisnis.",
      ],
    },
    contributions: {
      en: [
        "Contributed analytical problem-solving perspectives during group leadership and organizational discussions.",
        "Supported collaborative peer learning and open exchange of practical growth insights.",
      ],
      id: [
        "Menyumbangkan sudut pandang analitis dan pemecahan masalah dalam diskusi kelompok mengenai kepemimpinan dan organisasi.",
        "Mendukung suasana belajar kolaboratif serta pertukaran wawasan praktis antaranggota.",
      ],
    },
    achievements: {
      en: [
        "Leadership Foundations: learned how effective leaders set clear direction, listen actively, and align team accountability.",
        "Decision-Making Mindset: strengthened structured thinking when weighing trade-offs in team and organizational settings.",
        "Communication & Networking: built confidence in structured speaking, relationship-building, and cross-disciplinary collaboration.",
      ],
      id: [
        "Fondasi Kepemimpinan: mempelajari bagaimana pemimpin yang efektif menetapkan arah jelas, mendengarkan secara aktif, dan menjaga akuntabilitas tim.",
        "Pola Pikir Pengambilan Keputusan: memperkuat pemikiran terstruktur saat menimbang berbagai opsi dalam dinamika tim dan organisasi.",
        "Komunikasi & Jejaring: membangun kepercayaan diri dalam berbicara terstruktur, menjalin relasi profesional, dan berkolaborasi lintas bidang.",
      ],
    },
    images: [],
  },

  // === SECTION 3: HIMAMIRA (ORGANISASI KAMPUS) ===
  {
    id: "himamira-sponsorship",
    organization: "HIMAMIRA · Telkom University",
    organizationUrl: null,
    logo: null,
    badgeCode: "HIM",
    position: {
      en: "Head of Sponsorship Division",
      id: "Ketua Divisi Sponsorship",
    },
    period: {
      en: "2026 – Present",
      id: "2026 – Sekarang",
    },
    isPlaceholder: false,
    summary: {
      en: "Leading sponsorship strategy, partner outreach, proposal framing, and division workflow alignment across HIMAMIRA programs.",
      id: "Memimpin strategi sponsorship, pendekatan mitra, penyusunan proposal, dan koordinasi divisi dalam program kerja HIMAMIRA.",
    },
    impactHighlights: {
      en: ["Division Leadership", "Partner Outreach & Proposals", "Cross-Committee Alignment"],
      id: ["Kepemimpinan Divisi", "Pendekatan Mitra & Proposal", "Koordinasi Lintas Panitia"],
    },
    responsibilities: {
      en: [
        "Coordinate division workflows, task delegation, and outreach timelines for sponsorship initiatives.",
        "Oversee sponsorship proposal framing, partner communication, and alignment with event committees.",
        "Represent the division in internal coordination meetings to ensure clear deliverables and accountability.",
      ],
      id: [
        "Mengkoordinasikan alur kerja divisi, pembagian tugas, serta linimasa pendekatan sponsor.",
        "Mengawal penyusunan proposal kemitraan, komunikasi dengan calon mitra, dan penyelarasan bersama panitia program.",
        "Mewakili divisi dalam rapat koordinasi internal untuk menjaga kejelasan target dan akuntabilitas tim.",
      ],
    },
    contributions: {
      en: [
        "Structured collaborative workflows between sponsorship outreach and event execution needs.",
        "Built clear communication habits for presenting value propositions to external partners.",
      ],
      id: [
        "Menyusun alur kerja kolaboratif antara pendekatan sponsor dan kebutuhan pelaksanaan kegiatan.",
        "Membangun komunikasi yang terstruktur dalam menyampaikan nilai kerja sama kepada mitra eksternal.",
      ],
    },
    achievements: {
      en: [
        "Stepped up from division member to division leadership, taking direct ownership of team coordination.",
        "Strengthened negotiation readiness, stakeholder communication, and strategic planning under deadlines.",
      ],
      id: [
        "Dipercaya berkembang dari anggota menjadi ketua divisi dengan tanggung jawab langsung atas koordinasi tim.",
        "Mengasah kesiapan negosiasi, komunikasi pemangku kepentingan, dan perencanaan strategis sesuai tenggat waktu.",
      ],
    },
    images: [],
  },
  {
    id: "himamira-humas",
    organization: "HIMAMIRA · Telkom University",
    organizationUrl: null,
    logo: null,
    badgeCode: "HIM",
    position: {
      en: "Public Relations Division Member (Humas)",
      id: "Anggota Divisi Hubungan Masyarakat (Humas)",
    },
    period: {
      en: "Oct 2025 – Present",
      id: "Okt 2025 – Sekarang",
    },
    isPlaceholder: false,
    summary: {
      en: "Managing external communication channels, inter-organization relations, and publicity coordination for HIMAMIRA.",
      id: "Menangani saluran komunikasi eksternal, hubungan antarorganisasi, serta koordinasi publikasi program HIMAMIRA.",
    },
    impactHighlights: {
      en: ["External Communication", "Stakeholder Coordination", "Promoted to Sponsorship Lead"],
      id: ["Komunikasi Eksternal", "Koordinasi Mitra & Publik", "Berlanjut ke Ketua Sponsor"],
    },
    responsibilities: {
      en: [
        "Assist external outreach, official communication channels, and coordination with fellow student organizations.",
        "Support information flow and publicity coordination for organizational activities.",
        "Collaborate with cross-division teammates to keep messaging consistent and approachable.",
      ],
      id: [
        "Membantu komunikasi eksternal, saluran informasi resmi, dan koordinasi bersama organisasi mahasiswa lainnya.",
        "Mendukung alur informasi serta koordinasi publikasi untuk kegiatan organisasi.",
        "Berkolaborasi lintas divisi guna menjaga pesan organisasi tetap konsisten dan mudah dipahami.",
      ],
    },
    contributions: {
      en: [
        "Helped maintain responsive communication bridges between internal committees and external parties.",
        "Contributed actively to division planning and day-to-day coordination since October 2025.",
      ],
      id: [
        "Membantu menjaga jembatan komunikasi yang responsif antara kepanitiaan internal dan pihak eksternal.",
        "Berkontribusi aktif dalam perencanaan divisi dan koordinasi harian sejak Oktober 2025.",
      ],
    },
    achievements: {
      en: [
        "Built foundational experience in public-facing communication and organizational teamwork.",
        "Laid the communication groundwork that supported progression into Sponsorship Division leadership.",
      ],
      id: [
        "Membangun fondasi kuat dalam komunikasi publik dan kerja sama tim di lingkungan organisasi kampus.",
        "Menjadi bekal komunikasi strategis yang mendukung amanah lanjutan sebagai Ketua Divisi Sponsorship.",
      ],
    },
    images: [],
  },
];
