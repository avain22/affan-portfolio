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
    id: "project-08",
    slug: "waste-image-classification-efficientnet",
    number: "01",
    title: {
      en: "Waste Image Classification — EfficientNet-B0 (1st Place FORTRAN 2026)",
      id: "Klasifikasi Citra Sampah — EfficientNet-B0 (Juara 1 FORTRAN 2026)",
    },
    category: "data-analytics",
    status: "completed",
    shortDescription: {
      en: "1st Place (TOP 1 Mini Paper) FORTRAN 2026 project: two-stage EfficientNet-B0 transfer learning on Kaggle + RealWaste (98.5% 4-bin accuracy, +39.2 pts gain on real landfill photos) deployed live in-browser via ONNX Runtime Web.",
      id: "Juara 1 (TOP 1 Mini Paper) FORTRAN 2026: transfer learning EfficientNet-B0 dua tahap pada gabungan Kaggle + RealWaste (akurasi 4 tempat sampah 98,5%, lonjakan +39,2 poin pada sampah nyata) dengan demo live ONNX di browser.",
    },
    technologies: [
      "PyTorch",
      "EfficientNet-B0",
      "ONNX Runtime Web",
      "React",
      "TypeScript",
      "Gradio",
      "Python",
    ],
    thumbnail: "/images/project-waste-classifier.svg",
    thumbnailAlt: {
      en: "Animated architecture preview of the EfficientNet-B0 Waste Image Classification system mapping 9 materials to 4 bins with 98.5% bin accuracy",
      id: "Pratinjau animasi arsitektur sistem Klasifikasi Citra Sampah EfficientNet-B0 yang memetakan 9 material ke 4 tempat sampah dengan akurasi 98,5%",
    },
    details: {
      overview: {
        en: "Winner of 1st Place (TOP 1 Mini Paper, Group 14 — DSIS track) at FORTRAN 2026, School of Computing, Telkom University. This end-to-end computer vision system takes a single photo of a waste item, predicts its material across 9 classes (baterai, kaca, kardus, kertas, logam, organik, plastik, residu, tekstil), and maps it to 4 Indonesian waste bins (Organik, Anorganik, B3, Residu)—paired with a live client-side ONNX Runtime Web demo, interactive research dashboard, and full PyTorch/Gradio reproduction pipeline.",
        id: "Pemenang Juara 1 (TOP 1 Mini Paper, Kelompok 14 — Bidang DSIS) pada FORTRAN 2026, Fakultas Informatika Universitas Telkom. Sistem visi komputer end-to-end ini menerima satu foto sampah, memprediksi jenis material pada 9 kelas (baterai, kaca, kardus, kertas, logam, organik, plastik, residu, tekstil), dan memetakannya ke 4 tempat sampah (Organik, Anorganik, B3, Residu)—dilengkapi demo web live berbasis ONNX Runtime Web, dashboard riset interaktif, serta pipeline reproduksi PyTorch & Gradio lengkap.",
      },
      problemStatement: {
        en: "Source-level waste sorting frequently fails because people hesitate over which bin to choose. Meanwhile, popular public waste datasets (such as Kaggle Garbage Classification) consist mostly of clean product photos on plain backgrounds—causing models with >96% lab accuracy to collapse when tested on real, dirty, crumpled landfill waste (a severe domain gap reinforced by file-size shortcut learning).",
        id: "Pemilahan sampah di sumber sering gagal karena masyarakat ragu memilih tempat sampah yang tepat. Di sisi lain, dataset sampah publik populer (seperti Kaggle Garbage Classification) didominasi foto produk bersih berlatar polos—sehingga model dengan akurasi >96% di uji lab jatuh drastis saat menghadapi foto sampah nyata yang kotor dan lecek (domain gap besar yang diperparah shortcut learning ukuran berkas).",
      },
      objectives: {
        en: [
          "Audit and clean public waste datasets by fixing paletted PNG-in-JPG integrity issues, removing MD5 exact duplicates and conflicting labels, grouping 64-bit pHash near-duplicates (Hamming <= 4), and exposing file-size shortcut bias.",
          "Quantify the exact domain gap between clean product photos (Kaggle) and real landfill photos (RealWaste) under leakage-free 70/10/20 Stratified Group K-Fold splits.",
          "Recover real-world waste accuracy through two-stage EfficientNet-B0 transfer learning on combined Kaggle + RealWaste data without hurting product-photo accuracy.",
          "Deploy an exact, accessible web implementation featuring Test-Time Augmentation (TTA), a 50%/70% confidence threshold ('Belum Yakin' fallback), and human-in-the-loop user correction logging for retraining.",
        ],
        id: [
          "Mengaudit dan membersihkan dataset sampah publik: menangani berkas PNG berpalet berekstensi .jpg, membuang duplikat eksak MD5 dan label bertentangan, mengelompokkan hampir-duplikat pHash 64-bit (Hamming <= 4), serta membuktikan gejala shortcut learning.",
          "Mengukur secara tepat besarnya domain gap antara foto produk bersih (Kaggle) dan foto sampah nyata (RealWaste) menggunakan pembagian data anti-bocor 70/10/20 Stratified Group K-Fold.",
          "Meningkatkan akurasi pada sampah nyata secara signifikan lewat transfer learning EfficientNet-B0 dua tahap pada gabungan Kaggle + RealWaste tanpa menurunkan akurasi foto produk.",
          "Menerapkan sistem secara persis pada aplikasi web interaktif dengan Test-Time Augmentation (TTA), ambang keyakinan 50%/70% (respons 'Belum Yakin'), dan fitur koreksi pengguna untuk pelatihan ulang.",
        ],
      },
      proposedSolution: {
        en: "A leakage-free data cleaning & two-stage EfficientNet-B0 (ImageNet-1K, 5.3M params) pipeline deployed both as a Python/Gradio demo and as a zero-backend static web application running the trained ONNX model directly in any browser via WebAssembly (ONNX Runtime Web) with live webcam capture, 9 real waste sample tests, interactive confusion matrix, and exportable correction queue.",
        id: "Pipeline pembersihan data anti-bocor dan transfer learning EfficientNet-B0 dua tahap (ImageNet-1K, 5,3 juta parameter) yang diterapkan baik sebagai aplikasi Gradio Python maupun aplikasi web statis tanpa server GPU yang menjalankan model ONNX terlatih langsung di browser via WebAssembly (ONNX Runtime Web), lengkap dengan kamera langsung, 9 sampel sampah nyata, confusion matrix interaktif, dan antrean koreksi siap ekspor.",
      },
      technicalApproach: {
        en: [
          "Data Audit & Cleaning (`ml/dataset_pipeline.py`): Scanned all 20,267 images (15,515 Kaggle + 4,752 RealWaste), converted all images to RGB (fixing 34 paletted PNGs with .jpg extension), removed 22 exact MD5 duplicates including 3 conflicting-label groups, grouped 161–162 pHash near-duplicate clusters via Union-Find, capped 2,000 images/class prioritizing RealWaste (14,213 total), and split 70/10/20 with StratifiedGroupKFold (zero group leakage).",
          "Two-Stage EfficientNet-B0 Training (`ml/train.py`): ImageNet-1K pretrained backbone fine-tuned in Stage 1 (2 epochs frozen @ lr 1e-3) and Stage 2 (10 epochs full unfreeze @ lr 2e-4) using AdamW (wd=1e-4), OneCycleLR, sqrt balanced class weights + label smoothing 0.1, and material-safe augmentations (RandomResizedCrop 0.5–1.0, H/V flip, +-15 deg rotation, brightness/contrast/saturation with hue unchanged, RandomErasing p=0.25).",
          "TTA & Confidence Guard (`ml/export_onnx.py` & `src/lib/wasteModel.ts`): Exported trained checkpoint to a self-contained 15.32 MB ONNX model (PyTorch vs ONNX probability parity 7.35e-6), running batched original + horizontal-mirror TTA in-browser with adjustable 50%/70% threshold returning 'Belum Yakin' on low-confidence items.",
          "Human-in-the-Loop Retraining & Gradio Parity (`ml/gradio_app.py` & `src/lib/correctionsStore.ts`): Captures user label corrections with 224x224 thumbnails and metadata for direct ingestion into the next training round via `--corrections-dir`.",
        ],
        id: [
          "Audit & Pembersihan Data (`ml/dataset_pipeline.py`): Memindai seluruh 20.267 citra (15.515 Kaggle + 4.752 RealWaste), konversi eksplisit RGB (menangani 34 PNG berpalet berekstensi .jpg), membuang 22 duplikat eksak MD5 termasuk 3 grup label bertentangan, mengelompokkan 161–162 grup hampir-duplikat pHash dengan Union-Find, pembatasan 2.000 citra/kelas prioritas RealWaste (14.213 total), dan split 70/10/20 StratifiedGroupKFold anti-bocor.",
          "Pelatihan EfficientNet-B0 Dua Tahap (`ml/train.py`): Backbone pralatih ImageNet-1K di-fine-tune Tahap 1 (2 epoch fitur beku lr 1e-3) lalu Tahap 2 (10 epoch seluruh lapisan lr 2e-4) dengan AdamW (wd=1e-4), OneCycleLR, sqrt balanced class weights + label smoothing 0,1, serta augmentasi tanpa mengubah hue (RandomResizedCrop 0,5–1,0, flip H/V, rotasi ±15°, kecerahan/kontras/saturasi, RandomErasing p=0,25).",
          "TTA & Ambang Keyakinan (`ml/export_onnx.py` & `src/lib/wasteModel.ts`): Model diekspor menjadi berkas ONNX mandiri 15,32 MB (paritas probabilitas PyTorch vs ONNX 7,35e-6), menjalankan TTA rata-rata citra asli & cermin di browser dengan ambang 50%/70% yang menjawab 'Belum Yakin' saat ragu.",
          "Loop Koreksi Pengguna & Versi Gradio (`ml/gradio_app.py` & `src/lib/correctionsStore.ts`): Menyimpan koreksi label pengguna beserta pratinjau 224×224 dan metadata agar langsung masuk ke siklus pelatihan ulang melalui `--corrections-dir`.",
        ],
      },
      implementation: {
        en: "Published publicly on GitHub (`avain22/klasifikasi-citra-sampah-efficientnet-b0`) with a live interactive web demo hosted on GitHub Pages and archived officially on the FORTRAN 2026 Paper Archive (`tubes-fortran-angkatan25.vercel.app`). Includes full React + TypeScript + ONNX Runtime Web frontend, trained ONNX weights, 9 real test samples, and complete reproducible PyTorch/Gradio ML scripts.",
        id: "Dipublikasikan terbuka di GitHub (`avain22/klasifikasi-citra-sampah-efficientnet-b0`) dengan demo web interaktif live di GitHub Pages serta terarsip resmi pada Arsip Paper FORTRAN 2026 (`tubes-fortran-angkatan25.vercel.app`). Mencakup antarmuka React + TypeScript + ONNX Runtime Web, bobot ONNX terlatih, 9 sampel uji nyata, serta skrip reproduksi lengkap PyTorch dan Gradio.",
      },
      results: {
        en: [
          "Awarded 1st Place (TOP 1 Mini Paper) at FORTRAN 2026 (Informatics Batch '25, Telkom University — Group 14, DSIS track).",
          "Domain Gap Exposed (S1): Fine-tuned on Kaggle alone, accuracy reached 96.8% on Kaggle test images but collapsed by 42.3 points to 54.5% on real landfill photos (RealWaste); a Random Forest using only image dimensions & file size achieved 48.5% accuracy (0.93 F1 on clothes).",
          "Paper Final Model (S2): Adding RealWaste boosted real-photo accuracy by +39.2 points to 93.8% (Kaggle stayed 96.6%; gap shrunk from 42.3 to 2.8 pts), reaching 95.7% 9-class accuracy, 95.6% Macro-F1, and 98.5% 4-bin accuracy (97.4% bin accuracy on RealWaste).",
          "Live Web Reproduction: Re-trained EfficientNet-B0 S2 locally on RTX 5050 achieved 98.14% 4-bin accuracy, 95.29% 9-class accuracy, 96.60% Kaggle accuracy, and 9/9 test samples classified at 97.5%–99.2% confidence directly in the browser via 15.32 MB ONNX.",
        ],
        id: [
          "Meraih Juara 1 (TOP 1 Mini Paper) pada FORTRAN 2026 (Informatika Angkatan 25, Universitas Telkom — Kelompok 14, Bidang DSIS).",
          "Temuan Domain Gap (S1): Model yang dilatih hanya pada Kaggle meraih 96,8% pada uji Kaggle namun jatuh 42,3 poin menjadi 54,5% pada foto sampah nyata RealWaste; Random Forest hanya dari dimensi & ukuran berkas bahkan meraih akurasi 48,5% (F1 pakaian 0,93).",
          "Hasil Model Akhir Paper (S2): Penambahan RealWaste melonjakkan akurasi sampah nyata +39,2 poin menjadi 93,8% (Kaggle tetap 96,6%; selisih menyusut dari 42,3 ke 2,8 poin), dengan akurasi 9 kelas 95,7%, Macro-F1 95,6%, dan akurasi 4 tempat sampah 98,5% (97,4% khusus RealWaste).",
          "Reproduksi Web Live: Model EfficientNet-B0 S2 yang dilatih ulang di RTX 5050 meraih akurasi 4 tempat sampah 98,14%, 9 kelas 95,29%, uji Kaggle 96,60%, dan 9/9 sampel uji nyata terklasifikasi tepat (97,5%–99,2%) langsung di browser lewat ONNX 15,32 MB.",
        ],
      },
      lessonsLearned: {
        en: [
          "High accuracy on clean web-scraped benchmarks never guarantees real-world readiness—testing separately per domain and running shortcut audits exposes hidden dataset biases early.",
          "Preserving color hue during augmentation matters for material classification (e.g., brown cardboard vs green organic leaves), and same-bin confusions (clear plastic vs glass) still yield correct sorting outcomes.",
          "Exporting a compact 5.3M-parameter EfficientNet-B0 to ONNX Runtime Web brings genuine real-time deep learning inference to static portfolio hosting with zero server cost.",
        ],
        id: [
          "Akurasi tinggi pada dataset bersih hasil pencarian web tidak menjamin kesiapan di dunia nyata—evaluasi terpisah per sumber data dan uji shortcut sangat krusial sejak awal.",
          "Menjaga nilai hue saat augmentasi penting untuk pengenalan material (seperti kardus cokelat dan sayur hijau), sementara ketertukaran antar-kelas anorganik (plastik bening vs kaca) tetap menghasilkan tempat buang yang tepat.",
          "Mengekspor EfficientNet-B0 (5,3 juta parameter) ke ONNX Runtime Web menghadirkan inferensi deep learning real-time langsung di hosting statis portfolio tanpa biaya server GPU.",
        ],
      },
    },
    links: {
      github: "https://github.com/avain22/klasifikasi-citra-sampah-efficientnet-b0",
      liveDemo: "https://avain22.github.io/klasifikasi-citra-sampah-efficientnet-b0/",
    },
  },
  {
    id: "project-01",
    slug: "telu-pseudocode-extension",
    number: "02",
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
    number: "03",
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
    slug: "volunteer-management-cpp",
    number: "04",
    title: {
      en: "Social Volunteer Management System (C++ MLL & BST)",
      id: "Sistem Manajemen Kegiatan Relawan Sosial (C++ MLL & BST)",
    },
    category: "academic-projects",
    status: "completed",
    shortDescription: {
      en: "A pure C++17 console application built by a 3-student Telkom University team combining Multi Linked List (MLL-01) and Recursive Binary Search Tree (BST) with zero STL and zero break statements.",
      id: "Aplikasi console C++17 murni kolaborasi tim 3 mahasiswa Telkom University yang memadukan Multi Linked List (MLL-01) dan Binary Search Tree (BST) rekursif tanpa STL dan tanpa pernyataan break.",
    },
    technologies: ["C++", "Data Structures", "Multi Linked List", "Binary Search Tree", "Algorithms"],
    thumbnail: "/images/project-algorithm-platform.svg",
    thumbnailAlt: {
      en: "Animated architecture preview of the C++17 MLL-01 and Recursive BST Social Volunteer Management System",
      id: "Pratinjau animasi arsitektur Sistem Manajemen Kegiatan Relawan Sosial berbasis C++17 MLL-01 dan BST Rekursif",
    },
    details: {
      overview: {
        en: "Developed as a 3-person Data Structures capstone project (Group dikici, Class IF-49-REG10, Telkom University), this pure C++17 system synchronizes a Multi Linked List (MLL-01 for M-N volunteer-to-activity relations) with a Recursive Binary Search Tree (BST keyed by YYYYMMDD dates) to manage social volunteer events, quotas, schedule conflicts, and contribution reports without relying on STL containers.",
        id: "Dikembangkan sebagai Tugas Besar Struktur Data tim 3 orang (Kelompok dikici, Kelas IF-49-REG10, Telkom University), sistem C++17 murni ini menyinkronkan Multi Linked List (MLL-01 untuk relasi M-N relawan dan kegiatan) dengan Binary Search Tree (BST rekursif berbasis tanggal YYYYMMDD) untuk mengelola kegiatan sosial, kuota, bentrok jadwal, serta laporan kontribusi tanpa pustaka STL.",
      },
      problemStatement: {
        en: "Coordinating multiple social volunteer events requires checking capacity quotas, preventing double-booked volunteers on the same date, finding events within date ranges efficiently, and recommending qualified free volunteers—all under strict low-level pointer and memory-management constraints.",
        id: "Koordinasi berbagai kegiatan relawan sosial menuntut pengecekan kuota, pencegahan bentrok jadwal pada tanggal yang sama, pencarian rentang tanggal secara efisien, serta rekomendasi relawan berkeahlian yang masih kosong—semuanya di bawah aturan pointer dan pengelolaan memori dinamis secara manual.",
      },
      objectives: {
        en: [
          "Maintain strict synchronization between MLL-01 (parent/child/relation lists) and a recursive date-indexed BST with branch pruning.",
          "Enforce volunteer capacity limits and same-day schedule-conflict prevention during registration.",
          "Implement Topic 6 domain features: understaffed-activity reports, skill-matched volunteer recommendations, top-contributor tracking, appreciation certificates, cancellation notifications, and per-location summaries.",
          "Build a clean, validated interactive console menu (`main.cpp`) using disciplined while-loops without `break` statements and full dynamic memory cleanup.",
        ],
        id: [
          "Menjaga sinkronisasi ketat antara MLL-01 (daftar parent/child/relasi) dan BST rekursif berindeks tanggal dengan pruning cabang.",
          "Menegakkan validasi kuota kebutuhan relawan serta pencegahan bentrok jadwal pada tanggal yang sama saat pendaftaran.",
          "Mengimplementasikan fitur khusus Topik 6: laporan kekurangan relawan, rekomendasi relawan berkeahlian tanpa bentrok jadwal, peringkat jam kontribusi tertinggi, cetak sertifikat apresiasi, notifikasi pembatalan, dan rekap per lokasi.",
          "Membangun antarmuka menu console interaktif (`main.cpp`) bervalidasi rapi memakai loop `while` tanpa `break` serta pembersihan memori dinamis penuh.",
        ],
      },
      proposedSolution: {
        en: "A modular C++17 codebase (`tubes.h`, `tubes.cpp`, `main.cpp`) dividing ownership across three teammates: MLL-01 ADT, Recursive BST ADT, and Topic 6 Domain Features, Advisory Recommendations & Interactive Menu (Affan's ownership).",
        id: "Basis kode C++17 modular (`tubes.h`, `tubes.cpp`, `main.cpp`) dengan pembagian tugas rapi antar 3 anggota: ADT MLL-01, ADT BST Rekursif, serta Fungsionalitas Khusus Topik 6, Fitur Saran, & Menu Utama (tanggung jawab Affan).",
      },
      technicalApproach: {
        en: [
          "Custom pointer-based MLL-01 (parent insert-first, child insert-last, relation insert-first) synchronized with a recursive BST (YYYYMMDD key, duplicates to right subtree, in-order range search with pruning).",
          "Built Topic 6 operational logic: skill-matching conflict-free volunteer recommendations, accumulated contribution-hours leaderboard, appreciation certificate printer, cancellation alerts to registered volunteers, and STL-free per-location activity recap.",
          "Designed resilient `main.cpp` main menu & entity submenus (`menuRelawan`, `menuKegiatan`) using boolean loop guards (zero `break`), `getline` calendar/leap-year input validation, and `<iomanip>`-free ASCII volunteer tables.",
          "Compiled cleanly under `g++ -Wall -Wextra -Wpedantic -std=c++17` with full Initial State (I.S.) and Final State (F.S.) procedure contracts and verified across 19 automated integration scenarios.",
        ],
        id: [
          "MLL-01 berbasis pointer manual (parent insert-first, child insert-last, relasi insert-first) yang tersinkron dengan BST rekursif (key YYYYMMDD, duplikat ke subtree kanan, range search in-order dengan pruning).",
          "Membangun logika operasional Topik 6: rekomendasi relawan berkeahlian bebas bentrok jadwal, rekap jam kontribusi terbanyak, cetak sertifikat apresiasi, notifikasi pembatalan ke relawan terdaftar, dan rekap kegiatan per lokasi tanpa STL.",
          "Merancang menu utama & submenu entitas (`menuRelawan`, `menuKegiatan`) di `main.cpp` berbasis flag boolean (tanpa `break`), validasi input kalender & tahun kabisat via `getline` murni, serta tabel ASCII relawan tanpa `<iomanip>`.",
          "Dikompilasi bersih menggunakan `g++ -Wall -Wextra -Wpedantic -std=c++17` lengkap dengan spesifikasi I.S./F.S. pada seluruh prosedur serta teruji pada 19 skenario integrasi otomatis.",
        ],
      },
      implementation: {
        en: "Completed and verified with full source code (`main.cpp`, `tubes.h`, `tubes.cpp`), Phase 2 revised validation/submenu updates (commit `0bc9388`), compilation instructions, and technical report on GitHub. My ownership covered Topic 6 domain features, advisory features, calendar/leap-year input validation, table rendering, and the interactive `main.cpp` menu architecture.",
        id: "Selesai dikerjakan dan diverifikasi lengkap dengan kode sumber (`main.cpp`, `tubes.h`, `tubes.cpp`), pembaruan revisi validasi & submenu Tahap 2 (commit `0bc9388`), panduan kompilasi, serta laporan teknis di GitHub. Kontribusi saya mencakup fungsionalitas khusus Topik 6, fitur saran, validasi input kalender/kabisat, tampilan tabel, dan arsitektur menu interaktif `main.cpp`.",
      },
      results: {
        en: [
          "Delivered a complete zero-STL, zero-`break` C++17 system synchronizing MLL-01 and Recursive BST cleanly with 0 warnings under `-Wall -Wextra -Wpedantic`.",
          "Verified 19/19 end-to-end integration test cases including leap-year date validation, quota & conflict guards, duplicate-date BST queries, synchronized 2-child root deletion, certificates, and location recaps.",
          "Documented full I.S./F.S. contracts and published the final capstone repository publicly on GitHub.",
        ],
        id: [
          "Menghasilkan sistem C++17 murni tanpa STL dan tanpa `break` yang menyinkronkan MLL-01 dan BST Rekursif secara bersih dengan 0 warning di bawah flag `-Wall -Wextra -Wpedantic`.",
          "Memverifikasi 19/19 skenario uji integrasi end-to-end termasuk validasi tanggal kabisat, batas kuota & bentrok, pencarian tanggal kembar BST, penghapusan root 2 anak sinkron, sertifikat, dan rekap lokasi.",
          "Mendokumentasikan kontrak I.S./F.S. secara lengkap serta memublikasikan repositori kode secara terbuka di GitHub.",
        ],
      },
      lessonsLearned: {
        en: [
          "Building MLL and BST from raw pointers deepens intuition for memory safety, ownership, and time complexity trade-offs.",
          "Keeping two data structures synchronized on insert and delete requires disciplined helper contracts so state never drifts.",
          "Clear division between ADT primitives and user-facing workflows makes team integration smooth.",
        ],
        id: [
          "Membangun MLL dan BST dari pointer manual memperdalam intuisi mengenai keamanan memori, kepemilikan node, dan kompleksitas waktu.",
          "Menjaga sinkronisasi dua struktur data saat tambah/hapus membutuhkan kontrak fungsi pembantu yang disiplin agar state tidak menyimpang.",
          "Pemisahan yang tegas antara primitif ADT dan alur antarmuka pengguna membuat integrasi tim jauh lebih mulus.",
        ],
      },
    },
    links: {
      github: "https://github.com/nrj123k/tubes-std-relawan-kegiatan-sosial",
      liveDemo: null,
    },
  },
  {
    id: "project-04",
    slug: "affan-personal-portfolio",
    number: "05",
    title: {
      en: "AFFAN — Personal Brand & Interactive 3D Portfolio",
      id: "AFFAN — Personal Brand & Portofolio 3D Interaktif",
    },
    category: "web-development",
    status: "completed",
    shortDescription: {
      en: "A bilingual (EN/ID), Dark/Light personal brand website built with Next.js 16, TypeScript, Tailwind CSS v4, pure-GPU 3D card-to-navbar transitions, and automated GitHub Pages CI/CD.",
      id: "Website personal brand dwibahasa (EN/ID) dengan Mode Gelap/Terang yang dibangun memakai Next.js 16, TypeScript, Tailwind CSS v4, transisi kartu 3D menyatu ke navbar murni GPU, dan CI/CD GitHub Pages otomatis.",
    },
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "GitHub Actions"],
    thumbnail: "/images/project-smart-wifi.svg",
    thumbnailAlt: {
      en: "Animated preview of the AFFAN Personal Brand Website with floating 3D collector card and dual theme",
      id: "Pratinjau animasi Website Personal Brand AFFAN dengan kartu kolektor 3D melayang dan tema ganda",
    },
    details: {
      overview: {
        en: "My own production personal brand platform engineered from scratch to communicate identity, completed software builds, academic work, and organizational leadership through a custom interactive 3D card choreography—running smoothly across desktop and mobile without heavy WebGL overhead.",
        id: "Platform personal brand produksi yang dirancang dari nol untuk menampilkan identitas, karya perangkat lunak nyata, proyek akademik, dan kepemimpinan organisasi lewat koreografi kartu 3D interaktif—berjalan super ringan di desktop maupun HP tanpa beban WebGL berat.",
      },
      problemStatement: {
        en: "Generic portfolio templates either feel static and indistinguishable or sacrifice mobile smoothness and accessibility for heavy 3D canvases that stutter on everyday laptops and phones.",
        id: "Templat portofolio generik sering kali terasa kaku dan seragam, atau justru mengorbankan kelancaran di HP serta aksesibilitas demi kanvas 3D berat yang patah-patah di perangkat sehari-hari.",
      },
      objectives: {
        en: [
          "Deliver a signature, unmistakable 3D collector card with 6 bespoke page layouts that merges smoothly into the top Navbar (desktop) and compact Bottom Dock (mobile) using pure GPU `transform` + `opacity`.",
          "Support full English & Bahasa Indonesia routing (`/en`, `/id`), Dark & Light modes with high-contrast card inversion, and universal cross-platform Back navigation.",
          "Provide pure-CSS animated mini-demos and direct GitHub links for every showcased project.",
          "Maintain dual deployment compatibility: zero-config automated GitHub Pages static export while preserving Next.js `/api/contact` support for Vercel.",
        ],
        id: [
          "Menghadirkan kartu kolektor 3D ikonik dengan 6 layout halaman unik yang menyatu mulus ke Navbar atas (desktop) dan Bottom Dock kompak (HP) memakai `transform` + `opacity` murni GPU.",
          "Mendukung routing penuh Bahasa Inggris & Indonesia (`/en`, `/id`), Mode Gelap & Terang dengan kontras kartu otomatis, serta tombol Back lintas halaman di semua platform.",
          "Menyediakan demo mini animasi CSS murni dan tautan GitHub langsung pada setiap proyek.",
          "Menjaga kompatibilitas deploy ganda: ekspor statis otomatis ke GitHub Pages sambil tetap mempertahankan dukungan `/api/contact` Next.js untuk Vercel.",
        ],
      },
      proposedSolution: {
        en: "A modular Next.js 16 App Router architecture pairing structured bilingual content files (`src/content/*`) with a single Web Animations API GPU traveling card stage, responsive compact mobile dock, and automated GitHub Actions verification & Pages deployment.",
        id: "Arsitektur Next.js 16 App Router modular yang memadukan file konten dwibahasa terstruktur (`src/content/*`) dengan panggung kartu 3D Web Animations API murni GPU, Bottom Dock mobile responsif, serta verifikasi & deployment GitHub Actions otomatis.",
      },
      technicalApproach: {
        en: [
          "Built zero-repaint 3D card animations (`TravelingCardStage` & `MobileCardTransitionOverlay`) using Web Animations API (`transform` + `opacity` only) and `ResizeObserver` sticky anchor lanes.",
          "Engineered dual Dark/Light theme synchronization with anti-flash `<head>` initialization script, `useSyncExternalStore` hook, and high-contrast inverted collector card styling.",
          "Configured dual-target Next.js `pageExtensions` + `withBasePath` helper so `npm run build:pages` exports 30 static pages cleanly to GitHub Pages while `npm run build` retains `/api/contact` for Vercel.",
          "Automated continuous typecheck, ESLint, production build, and live Pages publishing via `.github/workflows/ci.yml` and `.github/workflows/pages.yml`.",
        ],
        id: [
          "Membangun animasi kartu 3D tanpa repaint (`TravelingCardStage` & `MobileCardTransitionOverlay`) memakai Web Animations API (`transform` + `opacity` murni) dan kolom jangkar sticky.",
          "Merancang sinkronisasi tema Gelap/Terang dengan skrip inisialisasi anti-kedip di `<head>`, hook `useSyncExternalStore`, serta kontras kartu otomatis.",
          "Mengonfigurasi `pageExtensions` ganda + helper `withBasePath` agar `npm run build:pages` mengekspor 30 halaman statis mulus ke GitHub Pages sementara `npm run build` tetap mempertahankan `/api/contact` untuk Vercel.",
          "Mengotomatiskan typecheck, ESLint, production build, dan publikasi Pages lewat `.github/workflows/ci.yml` dan `.github/workflows/pages.yml`.",
        ],
      },
      implementation: {
        en: "Live in production on GitHub Pages with full source code published publicly on GitHub. Every push to `main` passes automated TypeScript, ESLint, and Next.js builds before publishing.",
        id: "Sudah live di produksi melalui GitHub Pages dengan seluruh kode sumber tersedia terbuka di GitHub. Setiap push ke `main` melewati verifikasi TypeScript, ESLint, dan build Next.js secara otomatis sebelum dipublikasikan.",
      },
      results: {
        en: [
          "Shipped a live bilingual (EN/ID), Dark/Light personal brand website hosted on GitHub Pages with 30+ statically generated routes.",
          "Achieved smooth 60–120fps card-to-navbar and mobile bottom-dock transitions using pure GPU compositor layers.",
          "Set up automated CI verification and continuous deployment pipelines directly from GitHub.",
        ],
        id: [
          "Merilis situs personal brand dwibahasa (EN/ID) dengan Mode Gelap/Terang yang live di GitHub Pages dengan 30+ rute ter-generate statis.",
          "Mencapai transisi kartu menyatu ke navbar desktop dan bottom dock HP yang mulus 60–120fps lewat lapisan GPU compositor murni.",
          "Menjalankan pipeline CI verifikasi dan deployment berkelanjutan secara otomatis langsung dari GitHub.",
        ],
      },
      lessonsLearned: {
        en: [
          "Restricting transitions to GPU `transform` and `opacity` (avoiding live `blur` and `border-radius` animations) eliminates frame drops dramatically.",
          "Testing static export `basePath` and root redirects locally catches hosting edge cases before production deployment.",
          "Designing Dark and Light themes with intentional foreground/card contrast inversion makes key visual anchors stand out in both modes.",
        ],
        id: [
          "Membatasi transisi hanya pada `transform` dan `opacity` GPU (menghindari animasi `blur` dan `border-radius`) menghilangkan patah-patah secara drastis.",
          "Menguji `basePath` static export dan redirect root secara lokal mencegah error aset saat tayang di GitHub Pages.",
          "Merancang Mode Gelap dan Terang dengan kontras kartu terbalik membuat elemen utama selalu menonjol di kedua tema.",
        ],
      },
    },
    links: {
      github: "https://github.com/avain22/affan-portfolio",
      liveDemo: "https://avain22.github.io/affan-portfolio/",
    },
  },
  {
    id: "project-05",
    slug: "sales-data-analysis",
    number: "06",
    title: {
      en: "Olist E-Commerce Sales Decline — Root Cause Analysis",
      id: "Root Cause Analysis Penurunan Penjualan E-Commerce (Olist)",
    },
    category: "data-analytics",
    status: "completed",
    shortDescription: {
      en: "End-to-end Root Cause Analysis on 99,441 Brazilian e-commerce orders (Olist Kaggle dataset) combining statistical hypothesis testing, RFM retention, volume-vs-price decomposition, revenue leakage funnel, and a live interactive dashboard.",
      id: "Analisis akar masalah (Root Cause Analysis) end-to-end terhadap 99.441 pesanan e-commerce Brasil (dataset Olist Kaggle) dengan uji hipotesis statistik, segmentasi RFM, dekomposisi volume vs harga, funnel kebocoran pendapatan, dan dashboard web interaktif.",
    },
    technologies: [
      "Python",
      "Pandas",
      "SciPy",
      "Matplotlib",
      "Jupyter",
      "Interactive SVG Dashboard",
    ],
    thumbnail: "/images/project-sales-analytics.svg",
    thumbnailAlt: {
      en: "Analytical dashboard visualization of the Olist Brazilian E-Commerce Root Cause Analysis project",
      id: "Visualisasi dashboard analitis untuk proyek Root Cause Analysis E-Commerce Brasil Olist",
    },
    details: {
      overview: {
        en: "An end-to-end Senior Data Analyst case study investigating the post-September 2018 revenue collapse of Brazil's Olist marketplace using the official Brazilian E-Commerce Public Dataset by Olist from Kaggle (CC BY-NC-SA 4.0)—spanning 9 relational CSV tables, 99,441 orders, 112,650 items, 96,096 unique customers, 3,095 sellers, and R$ 16.01M GMV (Sep 2016 – Oct 2018). Delivered as a reproducible Python pipeline, executed Jupyter Notebook, executive report, 6 publication-grade 300-DPI charts, and a live zero-dependency interactive web dashboard.",
        id: "Studi kasus Senior Data Analyst end-to-end yang menginvestigasi penurunan pendapatan pasca-September 2018 pada platform e-commerce Olist Brasil menggunakan dataset publik resmi Brazilian E-Commerce Public Dataset by Olist dari Kaggle (lisensi CC BY-NC-SA 4.0)—mencakup 9 tabel CSV relasional, 99.441 pesanan, 112.650 item, 96.096 pelanggan unik, 3.095 seller, dan GMV R$ 16,01 juta (Sep 2016 – Okt 2018). Disajikan dalam pipeline Python reproducible, Jupyter Notebook ter-eksekusi, laporan eksekutif, 6 grafik publikasi 300-DPI, dan dashboard web interaktif.",
      },
      problemStatement: {
        en: "Management reported an abrupt post-September 2018 collapse in revenue and order volume and needed rigorous forensic validation to separate data truncation artifacts from real operational failures—testing logistics delays, customer retention fragility, product volume-vs-price shifts, regional dependency, and exact revenue leakage.",
        id: "Manajemen melaporkan anjloknya pendapatan dan volume pesanan secara drastis setelah September 2018 dan membutuhkan validasi forensik untuk memisahkan artefak ketidaklengkapan data dari kegagalan operasional nyata—menguji keterlambatan logistik, kerapuhan retensi pelanggan, perubahan volume vs harga produk, ketergantungan geografis, serta nilai pasti kebocoran pendapatan.",
      },
      objectives: {
        en: [
          "Audit and join all 9 raw Kaggle Olist CSV tables (including 1,000,163 raw geolocation rows) into cleaned Parquet master datasets with full data quality reconciliation.",
          "Statistically validate the post-September 2018 cliff while isolating the clean operational window (Jan 2017 – Aug 2018) to detect underlying pre-cliff structural decline.",
          "Test three core hypotheses—Operations/Delivery Delay (H1), Customer Acquisition vs Retention & RFM (H2), and Product Category Volume vs Price Decomposition (H3)—plus geographic HHI risk.",
          "Quantify exact Order Lifecycle Funnel drop-offs (Confirmed Lost Revenue vs At-Risk Pipeline) and ship an interactive portfolio web dashboard with a What-If Revenue Recovery Simulator.",
        ],
        id: [
          "Mengaudit dan menggabungkan seluruh 9 tabel CSV mentah Olist dari Kaggle (termasuk 1.000.163 baris geolokasi mentah) menjadi tabel master Parquet yang bersih beserta audit kualitas data.",
          "Memvalidasi jurang penurunan pasca-September 2018 secara statistik sambil mengisolasi jendela operasional bersih (Jan 2017 – Agu 2018) untuk mendeteksi pelemahan struktural pra-cliff.",
          "Menguji tiga hipotesis utama—Operasional/Keterlambatan Logistik (H1), Akuisisi vs Retensi Pelanggan & RFM (H2), dan Dekomposisi Volume vs Harga Kategori (H3)—beserta risiko konsentrasi geografis (HHI).",
          "Menghitung kebocoran pendapatan pada Funnel Siklus Hidup Pesanan (Confirmed Lost vs At-Risk Pipeline) serta merilis dashboard web interaktif lengkap dengan What-If Revenue Recovery Simulator.",
        ],
      },
      proposedSolution: {
        en: "A modular Python 3.12 analytics pipeline (uv, Pandas 3.1, NumPy 2.5, SciPy 1.18, PyArrow, Matplotlib 3.11, Seaborn 0.13, nbclient) generating a single reconciled JSON analytics layer that powers 6 static 300-DPI figures, an executed Jupyter Notebook, an Indonesian executive report, and a standalone HTML5/CSS3/Vanilla JS SVG dashboard published on GitHub Pages.",
        id: "Pipeline analitik Python 3.12 modular (uv, Pandas 3.1, NumPy 2.5, SciPy 1.18, PyArrow, Matplotlib 3.11, Seaborn 0.13, nbclient) yang menghasilkan satu lapisan agregasi JSON terrekonsiliasi untuk menggerakkan 6 grafik publikasi 300-DPI, Jupyter Notebook ter-eksekusi, laporan eksekutif Bahasa Indonesia, dan dashboard web interaktif HTML5/CSS3/Vanilla JS SVG mandiri di GitHub Pages.",
      },
      technicalApproach: {
        en: [
          "Data Provenance & Cleaning (`src/data_prep.py`): Automated Kaggle API ingestion (`scripts/download_data.py`), deduplication of 261,831 raw geolocation rows to 19,011 clean Brazilian zip medians for Haversine seller-to-customer distance (km), customer deduplication on `customer_unique_id` (96,096 unique buyers), and manual mapping of 2 untranslated Portuguese categories.",
          "Statistical Validation (`src/analysis.py`): Welch's two-sample t-test, Mann-Whitney U test, Pearson r & Spearman ρ correlations, Chi-Square (χ²) independence test & Relative Risk ratio across monthly (n=20 clean months) and order-level (n=95,824 reviewed deliveries) granularities.",
          "Diagnostic Frameworks: Two-layer cutoff vs organic trend decomposition, 7-bucket delivery delay tipping-point analysis, business-rule RFM segmentation (snapshot 2018-08-30) + M+1..M+6 cohort retention, exact Symmetric Midpoint Volume-vs-Price decomposition (0% residual), Geographic HHI concentration, and timestamp-based Funnel Leakage audit.",
          "Visualization & Portfolio Delivery (`src/generate_charts.py`, `scripts/build_dashboard.py`): 6 colorblind-safe 300-DPI Matplotlib figures, executed `nbclient` notebook, and a zero-dependency interactive SVG dashboard with Light/Dark theme, sortable 27-state risk table, and What-If Recovery Simulator.",
        ],
        id: [
          "Sumber Data & Pembersihan (`src/data_prep.py`): Unduh otomatis via Kaggle Public API (`scripts/download_data.py`), pembersihan 261.831 baris duplikat geolokasi menjadi 19.011 median kode pos untuk jarak Haversine seller–pelanggan (km), deduplikasi pelanggan pada `customer_unique_id` (96.096 pembeli unik), serta pemetaan 2 kategori Portugis yang hilang dari tabel translasi.",
          "Validasi Statistik (`src/analysis.py`): Welch's two-sample t-test, uji non-parametrik Mann-Whitney U, korelasi Pearson r & Spearman ρ, serta uji Chi-Square (χ²) & Relative Risk pada level bulanan (n=20 bulan operasional bersih) dan level pesanan (n=95.824 pesanan terkirim berulasan).",
          "Kerangka Diagnostik: Pemisahan anomali cutoff data vs tren organik pra-cliff, analisis 7 bucket tipping-point keterlambatan, segmentasi RFM berbasis aturan bisnis (snapshot 30 Agu 2018) + retensi kohort M+1 s.d. M+6, dekomposisi Symmetric Midpoint Volume vs Harga (residual 0%), indeks konsentrasi HHI geografis, dan audit Funnel Leakage berbasis timestamp.",
          "Visualisasi & Publikasi Web (`src/generate_charts.py`, `scripts/build_dashboard.py`): 6 grafik publikasi Matplotlib 300-DPI ramah buta warna, Jupyter Notebook ter-eksekusi (`nbclient`), serta dashboard web SVG interaktif tanpa dependensi CDN dengan Mode Terang/Gelap, tabel 27 state yang dapat dicari/diurutkan, dan What-If Recovery Simulator.",
        ],
      },
      implementation: {
        en: "Completed end-to-end and published publicly on GitHub (`avain22/analisis-data-penjualan`) with the live interactive dashboard deployed via GitHub Pages (`/docs`). Running `python scripts/run_pipeline.py` reproduces the entire pipeline—from Kaggle download through master Parquet tables, statistical JSON, 300-DPI charts, and the standalone HTML dashboard—in one command.",
        id: "Selesai dibangun secara menyeluruh dan dipublikasikan terbuka di GitHub (`avain22/analisis-data-penjualan`) dengan dashboard web interaktif live melalui GitHub Pages (`/docs`). Menjalankan `python scripts/run_pipeline.py` mereproduksi seluruh alur—dari unduh dataset Kaggle, tabel master Parquet, JSON statistik, 6 grafik 300-DPI, hingga dashboard HTML mandiri—dalam satu perintah.",
      },
      results: {
        en: [
          "Two-Layer Validation: Confirmed the -99.57% Sep 2018 collapse (16 orders, 0 delivered; Welch t = 49.61, p = 1.15e-129) is a dataset extraction cutoff after Aug 29, 2018, while uncovering real pre-cliff organic softening of -10.41% monthly revenue (Jun–Aug vs Mar–May 2018) and an Aug 2018 logistics relapse (10.39% late, record 84 cancellations).",
          "H1 Logistics Nuance: Late delivery correlates weakly with same-month cancellations (r = 0.07, n.s.) because 88.0% of cancellations happen before carrier handover, but devastates reviews (r = -0.78, p < 0.0001)—dropping ratings from 4.29 to 2.57 stars (7.01x 1-star risk; Day-4 tipping point: 53%–70% 1-star).",
          "H2 Primary Structural Root Cause: Only 3.12% repeat customer rate (96.88% one-time buyers; 0.49% M+1 cohort retention), making slowing new-customer acquisition responsible for 98.2% of the pre-cliff order drop, while R$ 8.78M (54.85% GMV) sits in Cooling/Lost 1x RFM pools.",
          "H3 Product, Geography & Leakage: Pre-cliff item drop (-R$ 361K) was 91.8% volume-driven (with sharp ASP erosion in watches_gifts -10.5% and baby -36.0%); São Paulo concentrates 70.3% of sellers & 37.5% of demand while RJ (#2 market) suffers 13.5% late rate and -17.4% contraction; total non-delivered leakage reached R$ 586,410 (Confirmed Lost R$ 269,735 with canceled AOV +43.4% higher than delivered).",
        ],
        id: [
          "Validasi Dua Lapis: Mengonfirmasi kolaps -99,57% di Sep 2018 (16 pesanan, 0 terkirim; Welch t = 49,61, p = 1,15e-129) sebagai cutoff ekstraksi data pasca-29 Agu 2018, sekaligus membongkar pelemahan organik pra-cliff -10,41% (Jun–Agu vs Mar–Mei 2018) serta relapse logistik Agu 2018 (10,39% telat, rekor 84 pembatalan).",
          "Nuansa H1 Logistik: Keterlambatan tidak berkorelasi langsung dengan pembatalan bulan sama (r = 0,07, n.s.) karena 88,0% pembatalan terjadi sebelum barang diserahkan ke kurir, tetapi menghancurkan skor ulasan (r = -0,78, p < 0,0001)—rating jatuh dari 4,29 menjadi 2,57 bintang (risiko bintang-1 7,01x; titik patah hari ke-4: 53%–70% bintang-1).",
          "H2 Akar Masalah Struktural Utama: Repeat customer rate hanya 3,12% (96,88% pembeli 1x; retensi kohort M+1 hanya 0,49%), sehingga 98,2% penurunan pesanan pra-cliff didorong melambatnya akuisisi baru, sementara R$ 8,78 juta (54,85% GMV) tertahan di segmen RFM 1x Cooling/Lost.",
          "H3 Produk, Geografi & Leakage: Penurunan item pra-cliff (-R$ 361K) 91,8% didorong volume (dengan erosi ASP tajam di watches_gifts -10,5% dan baby -36,0%); SP menguasai 70,3% seller & 37,5% GMV sementara RJ (pasar #2) terlambat 13,5% dan turun -17,4%; total kebocoran non-delivered mencapai R$ 586.410 (Confirmed Lost R$ 269.735 dengan AOV canceled +43,4% lebih mahal dari delivered).",
        ],
      },
      lessonsLearned: {
        en: [
          "Always run granular daily data-integrity audits before attributing dramatic cliffs solely to business failure—separating the Aug 29 cutoff from genuine structural cracks transformed the executive narrative.",
          "Distinguishing `customer_unique_id` from `customer_id` and separating pre-carrier cancellations from carrier transit delays prevents misleading conclusions on marketplace datasets.",
          "Serving charts, notebook, report, and interactive web dashboard from one reconciled JSON calculation layer guarantees 100% numeric consistency across every stakeholder artifact.",
        ],
        id: [
          "Selalu lakukan audit integritas data harian sebelum menyimpulkan jurang penurunan murni sebagai kegagalan bisnis—memisahkan cutoff 29 Agu dari kerapuhan struktural menghasilkan rekomendasi eksekutif yang jauh lebih tajam.",
          "Membedakan `customer_unique_id` dari `customer_id` serta memisahkan pembatalan pra-kurir dari keterlambatan transit mencegah kesimpulan kausal yang keliru pada data marketplace.",
          "Menggerakkan grafik statis, notebook, laporan, dan dashboard web interaktif dari satu lapisan JSON hasil kalkulasi menjamin konsistensi angka 100% di seluruh artefak.",
        ],
      },
    },
    links: {
      github: "https://github.com/avain22/analisis-data-penjualan",
      liveDemo: "https://avain22.github.io/analisis-data-penjualan/",
    },
  },
  {
    id: "project-06",
    slug: "smart-wifi-management-system",
    number: "07",
    title: {
      en: "Smart WiFi Management System (Multi-Tenant SaaS)",
      id: "Sistem Manajemen WiFi Cerdas (Multi-Tenant SaaS)",
    },
    category: "software-development",
    status: "completed",
    shortDescription: {
      en: "A full-stack multi-tenant SaaS WiFi management platform (Next.js 16 + NestJS 12 + Prisma 7/PostgreSQL) with 5-role RBAC, AES-256-GCM MikroTik integration, atomic vouchers (CSV/PDF), branded Captive Portal, and realtime SSE monitoring.",
      id: "Platform SaaS multi-tenant manajemen WiFi full-stack (Next.js 16 + NestJS 12 + Prisma 7/PostgreSQL) dengan RBAC 5 peran, integrasi MikroTik terenkripsi AES-256-GCM, voucher atomik (CSV/PDF), Captive Portal bermerek, dan monitoring SSE real-time.",
    },
    technologies: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "MikroTik API",
      "SSE",
    ],
    thumbnail: "/images/project-smart-wifi.svg",
    thumbnailAlt: {
      en: "Animated architecture preview of the Multi-Tenant Smart WiFi Management System with NestJS, MikroTik API, and PostgreSQL",
      id: "Pratinjau animasi arsitektur Sistem Manajemen WiFi Cerdas Multi-Tenant dengan NestJS, MikroTik API, dan PostgreSQL",
    },
    details: {
      overview: {
        en: "An end-to-end Multi-Tenant SaaS platform engineered in a pnpm TypeScript strict monorepo for cafes, hotels, boarding houses, offices, and local ISPs—centralizing tenant branding, 5-role RBAC, MikroTik router onboarding & sync, bandwidth profiles, atomic batch vouchers with printable PDF cards, branded guest Captive Portals, realtime SSE device health monitoring, alerting, analytics reports, and append-only audit logs.",
        id: "Platform Multi-Tenant SaaS end-to-end yang dibangun dalam pnpm monorepo TypeScript strict untuk kafe, hotel, kos, kantor, dan ISP lokal—memusatkan branding tenant, RBAC 5 peran, onboarding & sinkronisasi router MikroTik, paket bandwidth, voucher batch atomik dengan kartu PDF siap cetak, Captive Portal tamu bermerek, monitoring kesehatan perangkat real-time (SSE), alert gangguan, laporan analitik, dan audit log append-only.",
      },
      problemStatement: {
        en: "Small-to-medium WiFi operators commonly manage hotspot vouchers manually, lack real-time visibility into router health, risk storing router passwords in plaintext, struggle to enforce per-package bandwidth limits, and have no multi-tenant isolation, audit trail, or usage/revenue reporting.",
        id: "Operator WiFi skala kecil–menengah sering mengelola voucher hotspot secara manual, tidak memiliki visibilitas kondisi router secara real-time, berisiko menyimpan kata sandi router dalam plaintext, kesulitan menegakkan limit bandwidth per paket, serta belum memiliki isolasi multi-tenant, audit log, maupun laporan pendapatan.",
      },
      objectives: {
        en: [
          "Enforce strict multi-tenant data isolation and granular 5-role RBAC (Super Admin, Tenant Admin, Operator, Technician, Cashier) with JWT + refresh-token rotation and reuse detection.",
          "Guarantee zero plaintext router credentials via AES-256-GCM encryption at rest and integrate MikroTik RouterOS API/API-SSL behind a vendor-agnostic RouterAdapter pattern.",
          "Eliminate voucher double-redemption race conditions with atomic SQL transactions while supporting CSV and native printable PDF voucher card export alongside a branded public Captive Portal.",
          "Deliver real-time SSE device monitoring, automated offline/high-CPU/session-full alerting, CSV analytics reports, and < 2s overview performance for 100+ devices—with a lightweight PGlite local dev mode requiring zero Docker overhead.",
        ],
        id: [
          "Menegakkan isolasi data multi-tenant yang ketat dan RBAC granular 5 peran (Super Admin, Admin Tenant, Operator, Teknisi, Kasir) dengan JWT + rotasi refresh token dan deteksi pemakaian ulang.",
          "Menjamin 0 kredensial router plaintext menggunakan enkripsi AES-256-GCM at-rest serta mengintegrasikan MikroTik RouterOS API/API-SSL melalui pola RouterAdapter lintas vendor.",
          "Mencegah race condition double-redeem voucher lewat transaksi SQL atomik, lengkap dengan export CSV & PDF kartu voucher siap cetak serta Captive Portal publik bermerek.",
          "Menyajikan monitoring perangkat real-time via SSE, deteksi otomatis alert offline/CPU tinggi/sesi penuh, laporan CSV, dan performa overview < 2 detik untuk 100 perangkat—disertai mode lokal ringan PGlite tanpa Docker.",
        ],
      },
      proposedSolution: {
        en: "A modular pnpm monorepo (`apps/web`, `apps/api`, `packages/database`, `packages/shared`, `infra/docker`) built across 4 verified sprints: Next.js 16 App Router dashboard & Captive Portal, NestJS 12 REST API with Swagger/OpenAPI & standardized response envelopes, Prisma 7 PostgreSQL schema (13 relational tables) supporting dual PGlite/PostgreSQL drivers, and a clean MikroTik RouterOS API + Mock Adapter layer.",
        id: "Monorepo pnpm modular (`apps/web`, `apps/api`, `packages/database`, `packages/shared`, `infra/docker`) yang dibangun dalam 4 sprint terverifikasi: dashboard & Captive Portal Next.js 16 App Router, REST API NestJS 12 dengan Swagger/OpenAPI & response envelope standar, skema PostgreSQL Prisma 7 (13 tabel relasional) dengan dual driver PGlite/PostgreSQL, serta lapisan MikroTik RouterOS API + Mock Adapter.",
      },
      technicalApproach: {
        en: [
          "Auth, RBAC & Multi-Tenant Security (Sprint 1): scrypt password hashing, JWT access + hashed opaque refresh token rotation with reuse revocation, strict `X-Tenant-Id` anti-spoofing guard, Helmet, Throttler rate limiting, and secret-redacting append-only Audit Logs.",
          "Encrypted Devices & MikroTik Integration (Sprint 2): AES-256-GCM credential envelope encryption (`credentials_encrypted`, `iv`, `authTag`, `keyVersion`), native TCP/TLS MikroTik RouterOS binary API protocol (`net`/`tls`) paired with a zero-overhead Mock Adapter for hardware-free demos & CI.",
          "Packages, Atomic Vouchers & Captive Portal (Sprint 3): `routerProfileName` conflict validation, concurrency-safe atomic voucher redemption (`updateMany` guarded by `status = UNUSED`), zero-dependency PDF 1.4 printable voucher card generator, and branded `/portal/[tenantSlug]` with static fallback.",
          "Realtime Monitoring, Alerts & Reports (Sprint 4): Bounded-concurrency health-check poller, tenant-scoped Server-Sent Events (`/monitoring/stream`), deduplicated `DEVICE_OFFLINE`/`HIGH_CPU`/`SESSION_FULL` alert lifecycle with optional webhook dispatch, and usage/voucher/revenue CSV exports.",
        ],
        id: [
          "Keamanan Auth, RBAC & Multi-Tenant (Sprint 1): hashing kata sandi scrypt, rotasi refresh token ber-hash dengan pencabutan otomatis saat token dipakai ulang, guard anti-spoofing `X-Tenant-Id`, Helmet, rate limiting Throttler, serta Audit Log append-only yang menyaring data rahasia.",
          "Perangkat Terenkripsi & Integrasi MikroTik (Sprint 2): enkripsi envelope AES-256-GCM (`credentials_encrypted`, `iv`, `authTag`, `keyVersion`), protokol binary API MikroTik RouterOS native TCP/TLS (`net`/`tls`) berdampingan dengan Mock Adapter ringan tanpa overhead untuk demo & CI.",
          "Paket, Voucher Atomik & Captive Portal (Sprint 3): validasi konflik `routerProfileName`, penukaran voucher atomik anti-race-condition, generator kartu voucher cetak PDF 1.4 murni tanpa dependensi berat, serta `/portal/[tenantSlug]` bermerek dengan mode fallback statis.",
          "Monitoring Real-Time, Alert & Laporan (Sprint 4): poller health-check berkonkurensi terbatas, Server-Sent Events (`/monitoring/stream`) terisolasi per tenant, lifecycle alert `DEVICE_OFFLINE`/`HIGH_CPU`/`SESSION_FULL` dengan deduplikasi & webhook opsional, serta export CSV laporan penggunaan/voucher/pendapatan.",
        ],
      },
      implementation: {
        en: "Completed end-to-end across all 4 MVP sprints and published publicly on GitHub (`avain22/sistem-manajemen-wifi-cerdas`) with GitHub Actions CI, Docker Compose production configs, daily `pg_dump` backup script, and a zero-Docker PGlite local mode so anyone can boot the full stack with `pnpm dev`.",
        id: "Selesai dibangun secara menyeluruh mencakup seluruh 4 sprint MVP dan dipublikasikan terbuka di GitHub (`avain22/sistem-manajemen-wifi-cerdas`) lengkap dengan GitHub Actions CI, konfigurasi produksi Docker Compose, skrip backup harian `pg_dump`, serta mode lokal PGlite tanpa Docker agar seluruh aplikasi langsung berjalan lewat `pnpm dev`.",
      },
      results: {
        en: [
          "Passed 19/19 automated unit & end-to-end integration tests covering AES-256-GCM tamper checks, refresh-token reuse revocation, 5-role RBAC, strict cross-tenant isolation, MikroTik sync/failure diagnostics, and alert lifecycles.",
          "Verified atomic voucher redemption under 5-way parallel concurrency (exactly 1 HTTP 200 success, 4 HTTP 409 conflicts) plus genuine `%PDF-1.4` printable card and RFC-4180 CSV exports.",
          "Benchmarked `/api/v1/monitoring/overview` across 100 simulated MikroTik devices in 136 ms—14x faster than the < 2,000 ms PRD latency requirement.",
          "Built cleanly with 0 TypeScript strict errors, 0 ESLint warnings/errors, and 18 compiled Next.js 16 App Router routes.",
        ],
        id: [
          "Lulus 19/19 pengujian otomatis unit & integrasi E2E mencakup uji tamper AES-256-GCM, revokasi reuse refresh token, RBAC 5 peran, isolasi lintas tenant, sinkronisasi/error MikroTik, dan siklus hidup alert.",
          "Memverifikasi penukaran voucher atomik pada 5 request paralel serentak (tepat 1 sukses HTTP 200, 4 ditolak HTTP 409) serta ekspor PDF cetak `%PDF-1.4` valid dan CSV aman.",
          "Benchmark `/api/v1/monitoring/overview` pada 100 perangkat MikroTik simulasi tuntas dalam 136 ms—14x lebih cepat dari target PRD < 2.000 ms.",
          "Lolos penuh dengan 0 error TypeScript strict, 0 warning/error ESLint, dan 18 rute Next.js 16 App Router terkompilasi bersih.",
        ],
      },
      lessonsLearned: {
        en: [
          "Isolating vendor-specific router protocols behind a clean `RouterAdapter` interface enables full end-to-end CI verification and realistic demos without physical MikroTik hardware.",
          "Supporting dual PGlite/PostgreSQL Prisma 7 adapters keeps local development ultra-lightweight (~40 MB RAM, zero Docker) while maintaining 100% real PostgreSQL SQL semantics for production.",
          "Designing atomic conditional SQL updates and tenant-scoped guards from Sprint 1 prevents subtle race conditions and cross-tenant IDOR bugs as modules grow.",
        ],
        id: [
          "Memisahkan protokol vendor router di balik antarmuka `RouterAdapter` memungkinkan verifikasi E2E penuh di CI dan demo realistis tanpa membutuhkan hardware MikroTik fisik.",
          "Mendukung dual driver Prisma 7 PGlite/PostgreSQL menjaga pengembangan lokal tetap super ringan (~40 MB RAM, tanpa Docker) sambil mempertahankan 100% semantik PostgreSQL asli untuk produksi.",
          "Merancang update SQL kondisional atomik dan guard isolasi tenant sejak Sprint 1 mencegah race condition halus maupun kebocoran data lintas tenant saat jumlah modul bertambah.",
        ],
      },
    },
    links: {
      github: "https://github.com/avain22/sistem-manajemen-wifi-cerdas",
      liveDemo: "https://avain22.github.io/sistem-manajemen-wifi-cerdas/",
    },
  },
  {
    id: "project-07",
    slug: "algorithm-learning-platform",
    number: "08",
    title: {
      en: "Struktur Data — Interactive Algorithm & DSA Visualizer",
      id: "Struktur Data — Platform Pembelajaran Algoritma Interaktif",
    },
    category: "academic-projects",
    status: "completed",
    shortDescription: {
      en: "Complete interactive Data Structures & Algorithms visualizer (Next.js + TypeScript + Tailwind CSS) covering the entire Telkom University CDK2AAB4 syllabus—Pointer/ADT, SLL, DLL, CLL, Multi Linked List (MLL), Stack, Queue, Priority Queue, BST (4-case Delete + Level-Order), Graph (BFS/DFS/Topological Sort + Matrices), and Sorting/Searching—backed by 11 strict C++17 headers and 108 automated unit tests.",
      id: "Platform visualisasi Struktur Data & Algoritma interaktif lengkap (Next.js + TypeScript + Tailwind CSS) mencakup seluruh silabus CDK2AAB4 Telkom University—Pointer/ADT, SLL, DLL, CLL, Multi Linked List (MLL), Stack, Queue, Priority Queue, BST (Delete 4 kasus + Level-Order), Graph (BFS/DFS/Topological Sort + Matriks), dan Sorting/Searching—didukung 11 header C++17 ketat dan 108 unit test otomatis.",
    },
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "C++17",
      "Vitest",
      "GitHub Actions",
    ],
    thumbnail: "/images/project-algorithm-platform.svg",
    thumbnailAlt: {
      en: "Animated visualizer preview of the Struktur Data interactive sorting, searching, tree, and graph learning platform",
      id: "Pratinjau animasi platform pembelajaran Struktur Data interaktif untuk sorting, searching, tree, dan graf",
    },
    details: {
      overview: {
        en: "A complete interactive Computer Science learning platform covering the entire CDK2AAB4 Data Structures lecture slides (Slide 01–08) and Lab Modules (Modul 1–14) at Telkom University—combining a static-exported Next.js/React visualizer with 11 strict header-only C++17 implementations. Learners can step forward and backward deterministically through Pointer & ADT, Singly/Doubly/Circular/Multi Linked Lists (1-N & M-N), Stack, Queue, Min-Priority Queue, Binary Search Tree (4-case Delete + DFS/BFS Traversals), Graph (BFS/DFS/Topological Sort + Adjacency/Incidence Matrices), and Sorting/Searching while watching real-time metrics and synchronized C++17 code highlighting.",
        id: "Platform pembelajaran Ilmu Komputer interaktif yang mencakup keseluruhan Slide Perkuliahan CDK2AAB4 (Slide 01–08) dan Modul Praktikum Struktur Data (Modul 1–14) Universitas Telkom—memadukan web visualizer Next.js/React static export dengan 11 implementasi pustaka referensi C++17 header-only. Mahasiswa dapat menelusuri Pointer & ADT, Singly/Doubly/Circular/Multi Linked List (1-N & M-N), Stack, Queue, Min-Priority Queue, Binary Search Tree (Delete 4-Kasus + Traversal DFS/BFS), Graph (BFS/DFS/Topological Sort + Matriks Adjacency/Incidence), dan Sorting/Searching secara deterministik lengkap dengan highlight kode C++17 tersinkronisasi.",
      },
      problemStatement: {
        en: "Fundamental topics like sorting partitions, binary search elimination, pointer manipulation in linked lists/stacks/queues, recursive BST traversals, and graph frontier structures are typically taught via static slides—making it harder for learners to connect C++ code lines directly to runtime memory and complexity behavior.",
        id: "Materi fundamental seperti partisi sorting, eliminasi binary search, manipulasi pointer pada linked list/stack/queue, traversal rekursif BST, dan struktur frontier graf umumnya dipelajari lewat slide statis—sehingga mahasiswa kesulitan menghubungkan setiap baris kode C++ secara langsung dengan perubahan memori dan kompleksitas Big-O.",
      },
      objectives: {
        en: [
          "Cover 100% of Telkom University's CDK2AAB4 syllabus across 6 interactive tabs: Pointer & ADT (Slide 01), Linked Lists & Multi Linked List (SLL, DLL, CLL, MLL 1-N/M-N — Slides 02, 03, 06), Stack/Queue/Priority Queue (Slides 04–05), BST with 4-case Delete & Level-Order BFS (Slide 07), Graph BFS/DFS/Topological Sort + Matrices (Slide 08), and 5 Sorting + 2 Searching algorithms.",
          "Provide deterministic playback controls (Play, Pause, Step Forward/Backward, scrubber slider, Reset, 0.25x–4x speed, keyboard shortcuts) synced line-by-line with syntax-highlighted C++17 code.",
          "Include Big-O complexity cards (Best/Average/Worst Time & Space), bilingual EN/ID switching, and Dark/Light themes in a static export ready for GitHub Pages.",
          "Ship a complete 11-header C++17 reference library (`cpp/`) compiling cleanly under `g++ -Wall -Wextra -Wpedantic -std=c++17` with 108 automated unit tests and GitHub Actions CI/CD.",
        ],
        id: [
          "Mencakup 100% silabus CDK2AAB4 Telkom University pada 6 tab interaktif: Pointer & ADT (Slide 01), Linked List & Multi Linked List (SLL, DLL, CLL, MLL 1-N/M-N — Slide 02, 03, 06), Stack/Queue/Priority Queue (Slide 04–05), BST dengan Delete 4 kasus & Level-Order BFS (Slide 07), Graph BFS/DFS/Topological Sort + Matriks (Slide 08), serta 5 Sorting + 2 Searching.",
          "Menyediakan kontrol stepper deterministik (Play, Pause, Step Maju/Mundur, scrubber slider, Reset, kecepatan 0.25x–4x, shortcut keyboard) yang tersinkronisasi baris demi baris dengan kode C++17.",
          "Menyertakan kartu analisis kompleksitas Big-O (Best/Average/Worst Time & Space), mode dwibahasa EN/ID, serta Mode Gelap/Terang pada ekspor statis siap GitHub Pages.",
          "Menyediakan 11 header pustaka referensi C++17 mandiri (`cpp/`) yang lulus kompilasi ketat `g++ -Wall -Wextra -Wpedantic -std=c++17` beserta 108 unit test otomatis dan CI/CD GitHub Actions.",
        ],
      },
      proposedSolution: {
        en: "A pure TypeScript deterministic trace-engine architecture paired with Next.js 15 static export (`output: 'export'`) and a parallel RAII C++17 header library (`cpp/include/*.hpp`), verified automatically on every push by GitHub Actions CI and published live to GitHub Pages.",
        id: "Arsitektur trace-engine deterministik TypeScript murni yang dipadukan dengan Next.js 15 static export (`output: 'export'`) dan pustaka header C++17 RAII (`cpp/include/*.hpp`), diverifikasi otomatis di setiap push melalui GitHub Actions CI dan dipublikasikan live ke GitHub Pages.",
      },
      technicalApproach: {
        en: [
          "Pure Deterministic Trace Engines (`src/engines/*`): Every algorithm and structure operation emits an immutable step array recording RAM addresses, pointer re-links, 2D MLL parent-child states, BST/Graph snapshots, indegree maps, cumulative metrics, bilingual narratives, and 1-indexed C++17 active lines.",
          "Full-Syllabus Interactive Canvases (`src/components/visualizers/*`): Bespoke visualizers for RAM Pointer/ADT lab, SLL/DLL/CLL/MLL (1-N Pegawai→Anak & M-N Mahasiswa→MK with cascade parent deletion), Stack/Queue/Priority Queue, BST (4-case Delete + Level-Order BFS), Graph (BFS/DFS/Kahn Topological Sort + live Adjacency/Incidence Matrices), and Sorting/Searching.",
          "Strict 11-Header C++17 Reference Library (`cpp/include/*`): RAII implementations for `pointer_adt`, `sorting`, `searching`, `linked_list`, `doubly_linked_list`, `circular_linked_list`, `multi_linked_list`, `stack`, `queue`, `priority_queue`, `bst`, and `graph` verified by `cpp/tests/test_all.cpp`.",
          "Dual CI/CD Pipelines (`.github/workflows/ci.yml`, `deploy-pages.yml`): Automatically runs TypeScript strict checks, Vitest engine suites, Next.js static export (`NEXT_PUBLIC_BASE_PATH=/struktur-data`), `g++ -Wall -Wextra -Wpedantic -std=c++17` compilation/tests, and GitHub Pages deployment.",
        ],
        id: [
          "Trace Engine Deterministik Murni (`src/engines/*`): Setiap algoritma dan operasi struktur data menghasilkan array langkah immutable berisi alamat RAM, tautan pointer, state 2D MLL induk-anak, snapshot BST/Graf, peta indegree, metrik kumulatif, narasi dwibahasa, serta nomor baris kode C++17 aktif.",
          "Kanvas Interaktif Silabus Penuh (`src/components/visualizers/*`): Visualizer khusus untuk lab Pointer/ADT RAM, SLL/DLL/CLL/MLL (1-N Pegawai→Anak & M-N Mahasiswa→MK dengan hapus induk cascade), Stack/Queue/Priority Queue, BST (Delete 4-Kasus + Level-Order BFS), Graph (BFS/DFS/Topological Sort Kahn + Matriks Adjacency/Incidence live), dan Sorting/Searching.",
          "Pustaka Referensi 11 Header C++17 Ketat (`cpp/include/*`): Implementasi RAII untuk `pointer_adt`, `sorting`, `searching`, `linked_list`, `doubly_linked_list`, `circular_linked_list`, `multi_linked_list`, `stack`, `queue`, `priority_queue`, `bst`, dan `graph` yang diuji oleh `cpp/tests/test_all.cpp`.",
          "Pipeline CI/CD Ganda (`.github/workflows/ci.yml`, `deploy-pages.yml`): Menjalankan typecheck TypeScript, unit test Vitest, build static export Next.js (`NEXT_PUBLIC_BASE_PATH=/struktur-data`), kompilasi/uji `g++ -Wall -Wextra -Wpedantic -std=c++17`, serta deploy otomatis ke GitHub Pages.",
        ],
      },
      implementation: {
        en: "Completed end-to-end and published publicly on GitHub (`avain22/struktur-data`) with a live interactive demo hosted on GitHub Pages (`avain22.github.io/struktur-data/`). Both the web build/test suite and the 108-test C++17 suite run green on GitHub Actions.",
        id: "Selesai dibangun secara menyeluruh dan dipublikasikan terbuka di GitHub (`avain22/struktur-data`) dengan Live Demo interaktif di GitHub Pages (`avain22.github.io/struktur-data/`). Baik build/pengujian web maupun 108 uji C++17 berjalan hijau otomatis di GitHub Actions.",
      },
      results: {
        en: [
          "Passed 108/108 automated C++17 unit tests across Pointer/ADT, SLL, DLL, CLL, MLL (cascade delete), Stack, Queue, Priority Queue, BST (4-case Delete + Level-Order), Graph (BFS, DFS, Topological Sort + Cycle Detection + Matrices), Sorting, and Searching with 0 warnings under `g++ -Wall -Wextra -Wpedantic -std=c++17`.",
          "Passed 14/14 Vitest trace-engine suites verifying determinism, memory pointer swaps, DLL backward traversal, MLL cascade delete, BST In-Order Successor deletion, and Slide 08_4 Topological Sort.",
          "Shipped a complete 6-module Next.js static export live on GitHub Pages with bilingual EN/ID UI, Dark/Light themes, and synchronized C++17 code panel.",
          "Verified automated CI (Web + C++17) and continuous GitHub Pages deployment on every push to `main`.",
        ],
        id: [
          "Lulus 108/108 unit test C++17 otomatis mencakup Pointer/ADT, SLL, DLL, CLL, MLL (hapus cascade), Stack, Queue, Priority Queue, BST (Delete 4 kasus + Level-Order), Graph (BFS, DFS, Topological Sort + Deteksi Siklus + Matriks), Sorting, dan Searching dengan 0 warning di bawah `g++ -Wall -Wextra -Wpedantic -std=c++17`.",
          "Lulus 14/14 test suite Vitest yang memverifikasi determinisme, swap pointer RAM, penelusuran mundur DLL, hapus induk cascade MLL, delete In-Order Successor BST, serta Topological Sort Slide 08_4.",
          "Merilis static export Next.js 6 modul lengkap live di GitHub Pages dengan antarmuka dwibahasa EN/ID, Mode Gelap/Terang, dan panel kode C++17 tersinkronisasi.",
          "Memverifikasi CI otomatis (Web + C++17) serta deployment GitHub Pages berkelanjutan pada setiap push ke `main`.",
        ],
      },
      lessonsLearned: {
        en: [
          "Separating pure trace-generation engines from React UI components makes backward stepping, scrubber seeking, and automated unit testing trivial and rock-solid.",
          "Keeping interactive visualizer logic aligned with a real compiled C++17 reference library ensures educational line highlights remain faithful to authentic systems code.",
          "Configuring `basePath` + `.nojekyll` cleanly in Next.js static exports guarantees identical behavior between local dev and GitHub Pages subpath hosting.",
        ],
        id: [
          "Memisahkan trace-engine murni dari komponen UI React membuat fitur mundur langkah, slider scrubber, dan unit test otomatis jauh lebih sederhana dan deterministik.",
          "Menyelaraskan logika visualizer dengan pustaka C++17 nyata yang dikompilasi menjaga akurasi highlight baris kode terhadap implementasi sebenarnya.",
          "Konfigurasi `basePath` dan `.nojekyll` sejak awal menjamin static export Next.js berjalan identik antara lokal dan subpath GitHub Pages.",
        ],
      },
    },
    links: {
      github: "https://github.com/avain22/struktur-data",
      liveDemo: "https://avain22.github.io/struktur-data/",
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
