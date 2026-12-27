import type { ProjectCategory, ProjectEntry } from "./types";

/**
 * ============================================================================
 * PROJECTS & CASE STUDIES — AFFAN MANGI L
 * ============================================================================
 * - Completed projects reflect real engineering builds with verified scope.
 * - Planned / Concept initiatives are transparently labeled and never shown
 *   as completed deliverables.
 * - Private repositories omit broken public GitHub links until published.
 * ============================================================================
 */
export const projectCategories: { id: "all" | ProjectCategory }[] = [
  { id: "all" },
  { id: "software-development" },
  { id: "data-analytics" },
  { id: "web-development" },
  { id: "academic-projects" },
];

export const projects: ProjectEntry[] = [
  {
    id: "project-01",
    slug: "telu-pseudocode-extension",
    number: "01",
    title: {
      en: "Tel-U Pseudocode (Go Edition) — VS Code Extension",
      id: "Tel-U Pseudocode (Go Edition) — Ekstensi VS Code",
    },
    category: "software-development",
    status: "completed",
    shortDescription: {
      en: "A 3-person team VS Code extension for Telkom University algorithmic notation (.alg) with syntax highlighting, snippets, Practice/Exam modes, linter diagnostics, and Go conversion.",
      id: "Ekstensi VS Code kolaborasi tim 3 orang untuk notasi algoritmik Telkom University (.alg) lengkap dengan syntax highlighting, snippets, mode Practice/Exam, linter, dan konversi ke Go.",
    },
    technologies: ["TypeScript", "VS Code API", "TextMate Grammar", "Golang", "JSON"],
    thumbnail: "/images/project-telu-pseudocode.svg",
    thumbnailAlt: {
      en: "Diagram of Tel-U Pseudocode VS Code extension converting .alg algorithmic notation to Go code",
      id: "Diagram ekstensi VS Code Tel-U Pseudocode yang mengonversi notasi algoritmik .alg menjadi kode Go",
    },
    details: {
      overview: {
        en: "Built collaboratively by a 3-person Informatics team at Telkom University, Tel-U Pseudocode (Go Edition) brings first-class IDE support for Telkom University's algorithmic notation (program -> kamus -> algoritma -> endprogram) in .alg files, complete with Practice and Exam study modes and scaffold conversion to Go (Golang).",
        id: "Dibangun secara kolaboratif oleh tim 3 orang mahasiswa Informatika Telkom University, Tel-U Pseudocode (Go Edition) menghadirkan dukungan IDE penuh untuk notasi algoritmik khas Telkom University (program -> kamus -> algoritma -> endprogram) pada berkas .alg, lengkap dengan mode belajar Practice & Exam serta konversi kerangka kode ke Go (Golang).",
      },
      problemStatement: {
        en: "Computing students in Algorithm & Programming and Data Structures courses write pseudocode before implementing solutions in Go, yet standard text editors lack syntax highlighting, code snippets, block-closure checks, exam-safe settings, or structured Go mapping.",
        id: "Mahasiswa Computing pada mata kuliah Algoritma & Pemrograman serta Struktur Data menulis pseudocode sebelum mengimplementasikannya ke Go, namun editor teks biasa tidak memiliki pewarnaan sintaks, snippets, pemeriksaan struktur blok, mode ujian, maupun pemetaan ke Go.",
      },
      objectives: {
        en: [
          "Provide accurate syntax highlighting for .alg files and Markdown fenced code blocks.",
          "Accelerate algorithm drafting with clean code snippets, auto-closing pairs, folding, and comment alignment.",
          "Support both Practice Mode (full diagnostics, hover docs, snippets) and Exam Mode (highlighting only, suppressing inline/AI suggestions).",
          "Deliver clean 3-person module ownership with branch protection, pull-request reviews, and QA audits up to v1.0.0.",
        ],
        id: [
          "Menyediakan pewarnaan sintaks yang akurat untuk berkas .alg maupun blok kode di Markdown.",
          "Mempercepat penulisan algoritma dengan code snippets ringkas, pasangan kurung otomatis, folding, dan perataan komentar.",
          "Mendukung mode Practice (linter, hover docs, snippets penuh) serta mode Exam (pewarnaan saja tanpa bantuan otomatis/AI).",
          "Menjalankan kolaborasi tim 3 orang yang disiplin dengan alur branch, ulasan pull request, dan audit QA hingga rilis v1.0.0.",
        ],
      },
      proposedSolution: {
        en: "A modular VS Code extension divided cleanly across three collaborators: Grammar & Declarative Language Configuration (Affan's ownership), Core TypeScript Providers & Go Converter, and QA/Documentation/VSIX Release Packaging.",
        id: "Ekstensi VS Code modular dengan pembagian tanggung jawab yang rapi di antara tiga anggota tim: Grammar & Konfigurasi Bahasa Deklaratif (tanggung jawab Affan), Core TypeScript Providers & Go Converter, serta QA, Dokumentasi, dan Packaging VSIX.",
      },
      technicalApproach: {
        en: [
          "Authored TextMate grammar (syntaxes/telu-pseudo.tmLanguage.json) for program headers, kamus/algoritma sections, data types, operators, and comments.",
          "Implemented Markdown fenced codeblock grammar injection (markdown.telu-pseudo.codeblock) so .alg snippets highlight properly inside docs.",
          "Configured language-configuration.json, streamlined Tel-U snippets, fixed comment auto-alignment and Enter-key indentation edge cases after inline // comments.",
          "Collaborated through feature branches from dev, Conventional Commits, multi-round QA audits, and merged pull requests (#1, #3, #6, #9).",
        ],
        id: [
          "Menyusun TextMate grammar (syntaxes/telu-pseudo.tmLanguage.json) untuk struktur program, kamus/algoritma, tipe data, operator, dan komentar.",
          "Mengimplementasikan injeksi grammar Markdown (markdown.telu-pseudo.codeblock) agar blok kode .alg terwarnai rapi di dokumen.",
          "Mengonfigurasi language-configuration.json, menyederhanakan snippets Tel-U, serta memperbaiki kasus tepi indentasi Enter dan perataan komentar //.",
          "Berkolaborasi lewat branch fitur dari dev, Conventional Commits, beberapa putaran audit QA, dan pull request yang di-merge (#1, #3, #6, #9).",
        ],
      },
      implementation: {
        en: "Developed and verified up to release v1.0.0 across 12 merged pull requests on the shared repository. My contributions focused on the declarative language layer—TextMate syntax grammar, Markdown code-block highlighting injection, simplified snippets, comment indentation polish, and extension icon integration—tested directly in VS Code Extension Development Host.",
        id: "Dikembangkan dan diverifikasi hingga persiapan rilis v1.0.0 melalui 12 pull request yang di-merge pada repositori tim. Kontribusi saya berfokus pada lapisan bahasa deklaratif—TextMate syntax grammar, injeksi highlighting blok kode Markdown, penyederhanaan snippets, perbaikan indentasi komentar, dan integrasi ikon ekstensi—yang diuji langsung di VS Code Extension Development Host.",
      },
      results: {
        en: [
          "Shipped v1.0.0 package supporting .alg syntax highlighting, Markdown injection, snippets, Practice & Exam modes, diagnostics, and Convert to Go.",
          "Merged 4 dedicated feature and QA-fix pull requests covering grammar, snippets, Markdown highlighting, and Enter-key comment alignment.",
          "Maintained zero-conflict 3-person collaboration using clear directory boundaries and pull-request reviews.",
        ],
        id: [
          "Menghasilkan rilis v1.0.0 yang mendukung pewarnaan sintaks .alg, injeksi Markdown, snippets, mode Practice & Exam, linter, serta Convert to Go.",
          "Berhasil me-merge 4 pull request fitur dan perbaikan QA yang mencakup grammar, snippets, highlighting Markdown, dan perataan komentar saat tekan Enter.",
          "Menjaga kolaborasi tim 3 orang tanpa konflik berkat pemisahan direktori kerja dan ulasan pull request yang disiplin.",
        ],
      },
      lessonsLearned: {
        en: [
          "Small syntax edge cases—like Enter behavior after inline comments ending with braces—matter deeply for daily developer comfort.",
          "Separating declarative language files from TypeScript providers prevents merge conflicts and speeds up team iteration.",
          "Structured QA audit rounds catch subtle regex and grammar interactions before release.",
        ],
        id: [
          "Detail kecil seperti perilaku tombol Enter setelah komentar baris yang diakhiri kurung kurawal sangat memengaruhi kenyamanan pengguna.",
          "Memisahkan berkas bahasa deklaratif dari provider TypeScript mencegah merge conflict dan mempercepat iterasi tim.",
          "Putaran audit QA yang terstruktur efektif menangkap interaksi regex dan grammar yang halus sebelum rilis.",
        ],
      },
    },
    links: {
      github: "https://github.com/wildanpanjii/pseudotelyu",
      liveDemo: null,
    },
  },
  {
    id: "project-02",
    slug: "photo-sorter-telegram-bot",
    number: "02",
    title: {
      en: "All-in-One Photo Sorter Bot (Telegram & Google Drive)",
      id: "All-in-One Photo Sorter Bot (Telegram & Google Drive)",
    },
    category: "software-development",
    status: "completed",
    shortDescription: {
      en: "An automated Telegram bot that sorts hundreds to thousands of concert & event photos directly inside Google Drive with 0 MB local disk usage and 0 MB bot Drive quota.",
      id: "Bot Telegram otomatis untuk menyortir ratusan hingga ribuan foto konser & acara langsung di Google Drive dengan 0 MB penyimpanan disk lokal dan 0 MB kuota Drive bot.",
    },
    technologies: ["Node.js", "JavaScript", "grammY", "Google Drive API", "Sharp", "EXIF"],
    thumbnail: "/images/project-photo-sorter-bot.svg",
    thumbnailAlt: {
      en: "Architecture diagram of the Telegram Photo Sorter Bot processing Google Drive folders in RAM with zero disk storage",
      id: "Diagram arsitektur Bot Telegram Penyortir Foto yang memproses folder Google Drive langsung di RAM tanpa penyimpanan disk",
    },
    details: {
      overview: {
        en: "An end-to-end automation bot built for photographers, event organizers, and media teams to organize large concert, wedding, outdoor, and sports photo libraries directly inside Google Drive via Telegram—separating sessions/artists, sharp vs blurred frames, and shot framing (Wide, Medium, Close_Up) without downloading files to local storage.",
        id: "Bot otomatisasi end-to-end yang dibangun untuk fotografer, panitia acara, dan tim media guna merapikan ratusan hingga ribuan foto konser, pernikahan, outdoor, maupun olahraga langsung di Google Drive lewat Telegram—memisahkan sesi artis, foto tajam vs blur, serta jenis shot (Wide, Medium, Close_Up) tanpa mengunduh file ke penyimpanan lokal.",
      },
      problemStatement: {
        en: "Post-event media teams spend hours manually downloading gigabytes of raw concert photos from Google Drive, filtering out blurry or burst duplicates, separating artist sessions, and re-uploading sorted folders.",
        id: "Tim media pasca-acara sering menghabiskan berjam-jam mengunduh bergiga-giga foto mentah dari Google Drive, memilah foto blur atau burst duplikat, memisahkan sesi artis, lalu mengunggah ulang folder hasil sortir.",
      },
      objectives: {
        en: [
          "Operate with 0 MB local disk footprint by processing lightweight image previews strictly in RAM and clearing buffers immediately.",
          "Consume 0 MB of bot Google Drive quota using native Drive Move and automatic 0-byte Shortcut fallback on cross-owner shared folders.",
          "Provide accurate session grouping (rundown paste, EXIF time gaps, camera time-offset correction, multi-camera separation) and quality filtering.",
          "Deliver a clean, restart-proof 6-button Telegram interface supporting concurrent users, preview confirmation, and one-click undo.",
        ],
        id: [
          "Berjalan dengan 0 MB penggunaan disk lokal dengan menganalisis preview ringan sepenuhnya di RAM lalu langsung membersihkan buffer.",
          "Menggunakan 0 MB kuota Google Drive bot melalui Move langsung serta fallback otomatis ke Shortcut 0-byte pada shared folder lintas pemilik.",
          "Menyediakan pemisahan sesi yang akurat (paste rundown, jeda waktu EXIF, koreksi jam kamera, pemisahan body kamera) serta filter kualitas foto.",
          "Menghadirkan antarmuka Telegram 6 menu yang ringkas, tahan restart (checkpoint), mendukung multi-pengguna serentak, preview, dan undo.",
        ],
      },
      proposedSolution: {
        en: "A Node.js Telegram bot powered by grammY, Google Drive OAuth2 API, Sharp, and exifr—combining in-memory computer-vision heuristics (Grid 4x4 Laplacian sharpness, 256-bin exposure histograms, dHash burst detection, framing classification) with a clean wizard UX and global concurrency queue.",
        id: "Bot Telegram berbasis Node.js menggunakan grammY, Google Drive OAuth2 API, Sharp, dan exifr—memadukan analisis gambar di RAM (ketajaman Grid 4x4 Laplacian, histogram pencahayaan 256-bin, deteksi duplikat/burst dHash, klasifikasi framing) dengan antarmuka wizard ringkas dan antrean konkurensi global.",
      },
      technicalApproach: {
        en: [
          "In-RAM image analysis pipeline via Sharp & exifr: Grid 4x4 Laplacian blur scoring, 256-bin lighting histogram, dHash duplicate/burst grouping (<=3s), RAW+JPG pairing, and Wide/Medium/Close_Up framing.",
          "Zero-quota Google Drive orchestration supporting desktop & mobile Drive links, direct Move for owned folders, and 0-byte Drive Shortcut fallback on HTTP 403 cross-owner folders.",
          "Global concurrency JobQueue (MAX_CONCURRENT_USERS=5) with saved JSON checkpoints so preview confirmations, progress bars, and undo/rollback survive restarts.",
          "Adaptive self-learning preset tuning, Live Path Simulator, forward-ready summary reports, plus automated unit tests and Windows 1-click control scripts.",
        ],
        id: [
          "Alur analisis gambar di RAM menggunakan Sharp & exifr: skor blur Grid 4x4 Laplacian, histogram pencahayaan 256-bin, deteksi duplikat/burst dHash (<=3 detik), pasangan RAW+JPG, dan klasifikasi Wide/Medium/Close_Up.",
          "Orkestrasi Google Drive tanpa kuota bot yang mengenali tautan Drive desktop & HP, Move langsung pada folder milik sendiri, serta fallback Shortcut 0-byte untuk folder lintas pemilik (HTTP 403).",
          "Antrean konkurensi global JobQueue (MAX_CONCURRENT_USERS=5) dengan checkpoint tersimpan agar tombol konfirmasi preview, progress bar, dan undo tahan terhadap restart.",
          "Penyesuaian preset adaptif (self-learning), Live Path Simulator, laporan ringkas siap forward, serta unit test otomatis dan skrip kontrol 1-klik.",
        ],
      },
      implementation: {
        en: "Built through v3 with modular Node.js architecture (bot, analyzer, sorter, gdrive, queue, learner, presets, storage) and verified with Node's native test runner. The source repository is currently kept private while in active operational use; architecture walkthroughs and demos are available on request.",
        id: "Dikembangkan hingga versi v3 dengan arsitektur Node.js modular (bot, analyzer, sorter, gdrive, queue, learner, presets, storage) serta diuji dengan test runner bawaan Node. Repositori kode saat ini bersifat privat karena digunakan secara operasional; penjelasan arsitektur dan demo tersedia berdasarkan permintaan.",
      },
      results: {
        en: [
          "Eliminated local photo downloads (0 MB disk usage) and bot Google Drive storage consumption via direct Move and 0-byte Shortcut orchestration.",
          "Shipped 18 workflow features cleanly inside a 6-button Telegram wizard with Live Path Simulator, checkpoint resume, undo rollback, and forwardable reports.",
          "Added unit-tested concurrency queue (up to 5 simultaneous sorting jobs) and restart-proof preview state recovery.",
        ],
        id: [
          "Menghilangkan kebutuhan unduh foto ke laptop (0 MB disk) serta pemakaian kuota Drive bot melalui orkestrasi Move langsung dan Shortcut 0-byte.",
          "Menyediakan 18 fitur alur kerja secara ringkas di dalam 6 tombol menu wizard Telegram lengkap dengan Live Path Simulator, checkpoint, undo, dan laporan siap kirim.",
          "Dilengkapi antrean konkurensi teruji (hingga 5 pengguna bersamaan) serta pemulihan status preview yang tahan restart.",
        ],
      },
      lessonsLearned: {
        en: [
          "Handling real-world cloud constraints—like Google Drive shared-folder permissions and mobile URL variants—is just as critical as core image algorithms.",
          "Progressive disclosure in chat UI keeps powerful configuration options approachable instead of overwhelming users.",
          "Persisting lightweight checkpoints prevents lost work and makes long-running cloud automation resilient.",
        ],
        id: [
          "Menangani kendala nyata di cloud—seperti izin folder lintas pemilik di Google Drive dan variasi tautan HP—sama pentingnya dengan algoritma analisis gambar.",
          "Prinsip progressive disclosure pada antarmuka chat menjaga banyak opsi pengaturan tetap ringkas dan tidak membingungkan pengguna.",
          "Menyimpan checkpoint ringan mencegah progres hilang dan membuat otomatisasi cloud jangka panjang jauh lebih andal.",
        ],
      },
    },
    links: {
      github: "https://github.com/avain22/concert-photo-sorter-bot",
      githubPrivate: true,
      liveDemo: null,
    },
  },
  {
    id: "project-03",
    slug: "sales-data-analysis",
    number: "03",
    title: {
      en: "Sales Data Analysis",
      id: "Analisis Data Penjualan",
    },
    category: "data-analytics",
    status: "planned",
    shortDescription: {
      en: "Analyzing sales data to identify product performance, trends, and potential business opportunities.",
      id: "Menganalisis data penjualan untuk mengidentifikasi performa produk, tren, dan peluang bisnis potensial.",
    },
    technologies: ["Python", "SQL", "R", "Excel"],
    thumbnail: "/images/project-sales-analytics.svg",
    thumbnailAlt: {
      en: "Abstract analytical chart visualization representing the Sales Data Analysis project",
      id: "Visualisasi grafik analitis abstrak untuk proyek Analisis Data Penjualan",
    },
    details: {
      overview: {
        en: "A planned end-to-end data analytics initiative focused on transforming raw transactional sales records into clear, decision-ready business insights across product categories, periods, and customer behavior.",
        id: "Inisiatif analisis data end-to-end yang direncanakan untuk mengubah data transaksi penjualan mentah menjadi wawasan bisnis yang jelas terkait kategori produk, tren waktu, dan perilaku pelanggan.",
      },
      problemStatement: {
        en: "Small and growing businesses frequently collect transaction logs without a structured analytical workflow, leaving product performance trends, seasonal demand patterns, and revenue bottlenecks invisible.",
        id: "Bisnis yang sedang berkembang sering kali menyimpan catatan transaksi tanpa alur analisis terstruktur, sehingga tren performa produk, pola musiman, dan hambatan pendapatan tidak terlihat jelas.",
      },
      objectives: {
        en: [
          "Design a clean data ingestion and cleaning pipeline for transactional datasets.",
          "Write structured SQL queries to aggregate revenue, unit volume, and category trends.",
          "Apply statistical exploration in Python and R to detect meaningful patterns and anomalies.",
          "Present findings through clear executive summaries and structured spreadsheets.",
        ],
        id: [
          "Merancang alur pembersihan dan persiapan data yang rapi untuk dataset transaksi.",
          "Menulis kueri SQL terstruktur untuk mengagregasi pendapatan, volume unit, dan tren kategori.",
          "Menerapkan eksplorasi statistik menggunakan Python dan R untuk menemukan pola serta anomali penting.",
          "Menyajikan temuan dalam ringkasan yang jelas dan spreadsheet terstruktur.",
        ],
      },
      proposedSolution: {
        en: "Combine SQL-based querying with Python and R exploratory scripts to build a repeatable analytical notebook, paired with an Excel reporting template for non-technical stakeholders.",
        id: "Menggabungkan kueri berbasis SQL dengan skrip eksplorasi Python dan R untuk menghasilkan alur analisis yang dapat diulang, dilengkapi templat pelaporan Excel bagi pemangku kepentingan non-teknis.",
      },
      technicalApproach: {
        en: [
          "Data normalization and validation rules to handle missing entries and inconsistent formats.",
          "Relational SQL aggregation for cohort, period-over-period, and SKU-level views.",
          "Exploratory Data Analysis (EDA) in Python & R covering distributions, correlations, and trend decomposition.",
          "Clear visual storytelling focused on actionable recommendations rather than vanity charts.",
        ],
        id: [
          "Normalisasi data dan aturan validasi untuk menangani data kosong serta format tidak konsisten.",
          "Agregasi SQL relasional untuk analisis periode, kohort, dan performa tiap SKU.",
          "Exploratory Data Analysis (EDA) di Python & R meliputi distribusi, korelasi, dan dekomposisi tren.",
          "Penyajian visual yang berfokus pada rekomendasi nyata alih-alih grafik dekoratif semata.",
        ],
      },
      implementation: {
        en: "Currently in the planning stage: dataset selection, schema blueprint, and analytical question framing are being defined prior to building the repository and notebooks.",
        id: "Saat ini berada pada tahap perencanaan: pemilihan dataset, rancangan skema, serta perumusan pertanyaan analitis sedang disiapkan sebelum membangun repositori dan notebook.",
      },
      results: null,
      lessonsLearned: {
        en: [
          "Defining crisp business questions before touching code prevents aimless analysis.",
          "Combining SQL rigor with clear spreadsheet presentation bridges technical and business audiences.",
        ],
        id: [
          "Merumuskan pertanyaan bisnis secara tajam sebelum menulis kode mencegah analisis yang tidak terarah.",
          "Menggabungkan ketepatan SQL dengan penyajian spreadsheet yang rapi menjembatani tim teknis dan bisnis.",
        ],
      },
    },
    links: {
      github: "https://github.com/avain22?tab=repositories",
      githubIsProfileFallback: true,
      liveDemo: null,
    },
  },
  {
    id: "project-04",
    slug: "smart-wifi-management-system",
    number: "04",
    title: {
      en: "Smart WiFi Management System",
      id: "Sistem Manajemen WiFi Cerdas",
    },
    category: "software-development",
    status: "concept",
    shortDescription: {
      en: "A system for managing WiFi access based on purchased subscription duration.",
      id: "Sistem untuk mengelola akses WiFi berdasarkan durasi paket langganan yang dibeli pengguna.",
    },
    technologies: ["Golang", "MySQL", "Web Development"],
    thumbnail: "/images/project-smart-wifi.svg",
    thumbnailAlt: {
      en: "System architecture diagram concept for the Smart WiFi Management System",
      id: "Diagram konsep arsitektur sistem untuk Sistem Manajemen WiFi Cerdas",
    },
    details: {
      overview: {
        en: "A software architecture concept designed to automate time-bound WiFi access provisioning, session tracking, and subscription management for venues such as cafes, study spaces, or local hotspot providers.",
        id: "Konsep arsitektur perangkat lunak untuk mengotomatisasi pemberian akses WiFi berbasis durasi, pelacakan sesi, dan pengelolaan langganan bagi tempat seperti kafe, ruang belajar, atau penyedia hotspot lokal.",
      },
      problemStatement: {
        en: "Manual password sharing and ad-hoc hotspot access control make it difficult for venue operators to enforce fair bandwidth usage, monitor active sessions, and manage paid duration packages reliably.",
        id: "Berbagi kata sandi secara manual membuat pengelola tempat kesulitan menegakkan batas waktu akses, memantau sesi aktif, serta mengelola paket durasi berbayar secara konsisten.",
      },
      objectives: {
        en: [
          "Model subscription plans, voucher generation, and expiration rules in a relational MySQL database.",
          "Build a lightweight, concurrent backend service in Golang for authentication and session lifecycle tracking.",
          "Provide a clean web dashboard for operators to issue access codes and inspect active usage.",
          "Ensure reliable expiration handling and audit logging for every access session.",
        ],
        id: [
          "Memodelkan paket langganan, pembuatan voucher, dan aturan kedaluwarsa di basis data relasional MySQL.",
          "Membangun layanan backend yang ringan dan konkuren dengan Golang untuk autentikasi serta pengelolaan sesi.",
          "Menyediakan dasbor web yang bersih bagi pengelola untuk menerbitkan kode akses dan memantau penggunaan.",
          "Menjamin pencatatan sesi dan pemutusan akses kedaluwarsa secara akurat.",
        ],
      },
      proposedSolution: {
        en: "A modular Go backend exposing RESTful endpoints backed by MySQL, paired with a captive-portal style web frontend where users redeem time-limited credentials and operators monitor quotas.",
        id: "Backend Golang modular dengan API RESTful berbasis MySQL, dipadukan dengan antarmuka web tempat pengguna menukarkan kode akses berdurasi dan pengelola memantau kuota.",
      },
      technicalApproach: {
        en: [
          "Golang HTTP service structured with clean handler, service, and repository layers.",
          "Normalized MySQL schema covering users, packages, access tokens, and session logs.",
          "Scheduled expiration verification to revoke elapsed sessions consistently.",
          "Responsive web administration interface designed with straightforward operational flows.",
        ],
        id: [
          "Layanan HTTP Golang terstruktur dengan pemisahan lapisan handler, service, dan repository.",
          "Skema MySQL ternormalisasi untuk pengguna, paket durasi, token akses, dan log sesi.",
          "Verifikasi masa berlaku terjadwal untuk mengakhiri sesi yang telah habis durasinya secara konsisten.",
          "Antarmuka administrasi web yang responsif dengan alur operasional yang ringkas.",
        ],
      },
      implementation: {
        en: "Currently at the system concept stage: entity-relationship modeling, API contract sketching, and Golang backend structure are being researched prior to prototype implementation.",
        id: "Saat ini berada pada tahap konsep sistem: perancangan relasi entitas (ERD), kontrak API, dan struktur backend Golang sedang disiapkan sebelum tahap implementasi prototipe.",
      },
      results: null,
      lessonsLearned: {
        en: [
          "Time-sensitive access systems require clear state transitions (pending, active, expired, revoked) from day one.",
          "Designing clean relational constraints in MySQL simplifies backend validation logic significantly.",
        ],
        id: [
          "Sistem akses berbasis waktu memerlukan definisi transisi status yang jelas (pending, active, expired, revoked) sejak awal.",
          "Merancang relasi dan batasan tabel MySQL secara rapi sangat menyederhanakan logika validasi di backend.",
        ],
      },
    },
    links: {
      github: "https://github.com/avain22?tab=repositories",
      githubIsProfileFallback: true,
      liveDemo: null,
    },
  },
  {
    id: "project-05",
    slug: "algorithm-learning-platform",
    number: "05",
    title: {
      en: "Algorithm Learning Platform",
      id: "Platform Pembelajaran Algoritma",
    },
    category: "academic-projects",
    status: "concept",
    shortDescription: {
      en: "An educational platform for visualizing algorithms and fundamental data structures.",
      id: "Platform edukatif untuk memvisualisasikan algoritma dan struktur data fundamental.",
    },
    technologies: ["C++", "Algorithms", "Data Structures"],
    thumbnail: "/images/project-algorithm-platform.svg",
    thumbnailAlt: {
      en: "Binary tree and algorithmic graph visual for the Algorithm Learning Platform concept",
      id: "Visualisasi pohon biner dan graf algoritmik untuk konsep Platform Pembelajaran Algoritma",
    },
    details: {
      overview: {
        en: "An academic project concept aimed at helping Informatics students intuitively grasp how core algorithms and data structures operate step by step—connecting abstract pseudocode with visual state transitions.",
        id: "Konsep proyek akademik yang bertujuan membantu mahasiswa Informatika memahami cara kerja algoritma dan struktur data inti langkah demi langkah—menghubungkan pseudocode abstrak dengan perubahan keadaan visual.",
      },
      problemStatement: {
        en: "Fundamental topics like sorting, recursion, linked structures, trees, and graph traversal are often taught statically on slides, making it harder for learners to observe pointers, comparisons, and complexity behavior dynamically.",
        id: "Topik dasar seperti pengurutan, rekursi, struktur berantai, pohon, dan penelusuran graf sering diajarkan secara statis, sehingga pembelajar kesulitan mengamati pergerakan pointer, perbandingan, dan kompleksitas secara dinamis.",
      },
      objectives: {
        en: [
          "Provide clean, readable reference implementations of core algorithms in C++.",
          "Illustrate step-by-step execution states for sorting, searching, and tree/graph operations.",
          "Pair each algorithm with clear explanations of time and space complexity trade-offs.",
        ],
        id: [
          "Menyediakan implementasi referensi algoritma inti yang bersih dan mudah dibaca dalam bahasa C++.",
          "Memvisualisasikan status eksekusi langkah demi langkah untuk pengurutan, pencarian, serta operasi pohon/graf.",
          "Menyertakan penjelasan ringkas mengenai kompleksitas waktu dan ruang pada setiap algoritma.",
        ],
      },
      proposedSolution: {
        en: "An interactive learning module pairing structured C++ algorithmic implementations with visual state steppers so students can trace operations forward, backward, and compare complexity growth.",
        id: "Modul pembelajaran interaktif yang memadukan implementasi algoritma C++ terstruktur dengan visualisasi langkah demi langkah agar mahasiswa dapat menelusuri operasi maju-mundur dan membandingkan kompleksitas.",
      },
      technicalApproach: {
        en: [
          "Reference algorithm library written cleanly in C++ covering arrays, linked lists, stacks, queues, trees, and sorting.",
          "Deterministic trace-event design so each comparison, swap, or traversal step can be rendered visually.",
          "Structured learning modules grouped by difficulty and computational complexity.",
        ],
        id: [
          "Pustaka referensi algoritma dalam C++ mencakup array, linked list, stack, queue, tree, dan pengurutan.",
          "Rancangan trace-event deterministik agar setiap perbandingan, pertukaran, atau penelusuran dapat divisualisasikan.",
          "Modul pembelajaran terstruktur berdasarkan tingkat kesulitan dan kompleksitas komputasi.",
        ],
      },
      implementation: {
        en: "Currently in the concept phase as an academic exploration alongside Informatics coursework at Telkom University.",
        id: "Saat ini berada pada tahap konsep sebagai eksplorasi akademik sejalan dengan pembelajaran algoritma dan struktur data di jurusan Informatika Telkom University.",
      },
      results: null,
      lessonsLearned: {
        en: [
          "Explaining an algorithm clearly to someone else is one of the best tests of true comprehension.",
          "Breaking complex procedures into discrete observable states clarifies edge cases immediately.",
        ],
        id: [
          "Menjelaskan suatu algoritma dengan jelas kepada orang lain adalah ujian terbaik untuk memahami konsepnya secara mendalam.",
          "Memecah prosedur kompleks menjadi status diskret yang teramati membantu menemukan kasus tepi (edge cases) lebih cepat.",
        ],
      },
    },
    links: {
      github: "https://github.com/avain22?tab=repositories",
      githubIsProfileFallback: true,
      liveDemo: null,
    },
  },
];

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsBySlugs(slugs: string[]): ProjectEntry[] {
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((entry): entry is ProjectEntry => Boolean(entry));
}
