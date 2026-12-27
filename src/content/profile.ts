import type { ProfileConfig } from "./types";

/**
 * ============================================================================
 * CENTRAL PROFILE CONFIGURATION — AFFAN MANGI L
 * ============================================================================
 * Update personal identity, social links, CV document, and portrait image here.
 * To enable direct CV download later, place the PDF at:
 *   `public/documents/affan-cv.pdf`
 * and change `cvUrl` below to `"/documents/affan-cv.pdf"`.
 * ============================================================================
 */
export const profile: ProfileConfig = {
  fullName: "Affan Mangi L",
  displayName: "AFFAN",
  brandMark: "AFFAN.",
  tagline: {
    en: "Beyond Code, Building Impact.",
    id: "Melampaui Kode, Membangun Dampak.",
  },
  professionalTitle: {
    en: "Informatics Student at Telkom University ('25)",
    id: "Mahasiswa Informatika Telkom University ('25)",
  },
  positioning: {
    en: "An aspiring technology professional combining software development, analytical thinking, and continuous learning to build practical digital solutions.",
    id: "Calon profesional teknologi yang memadukan pengembangan perangkat lunak, pemikiran analitis, dan pembelajaran berkelanjutan untuk membangun solusi digital yang nyata.",
  },
  biography: {
    en: [
      "I'm Affan Mangi L, an Informatics student at Telkom University (Class of 2025) based in Bandung, with a strong interest in technology, analytical thinking, and software development.",
      "I enjoy exploring how technology can solve real-world problems, improve efficiency, and create meaningful opportunities—from collaborative developer tools to cloud automation bots.",
      "My journey is driven by curiosity, continuous learning, organizational leadership, and the desire to turn ideas into practical solutions.",
    ],
    id: [
      "Saya Affan Mangi L, mahasiswa Informatika Telkom University (Angkatan 2025) di Bandung yang memiliki ketertarikan kuat pada teknologi, pemikiran analitis, dan pengembangan perangkat lunak.",
      "Saya senang mengeksplorasi bagaimana teknologi dapat menyelesaikan permasalahan nyata, meningkatkan efisiensi, dan menciptakan peluang bermanfaat—mulai dari alat bantu developer kolaboratif hingga bot otomatisasi cloud.",
      "Perjalanan saya didorong oleh rasa ingin tahu, pembelajaran berkelanjutan, pengalaman kepemimpinan organisasi, dan keinginan untuk mengubah ide menjadi solusi nyata.",
    ],
  },
  email: "affanmangi22@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/affan-mangi-l-0318a0397/",
  githubUrl: "https://github.com/avain22",
  // Drop your PDF into `public/documents/affan-cv.pdf` and change this to "/documents/affan-cv.pdf"
  cvUrl: null,
  profileImage: "/images/affan-profile.jpg",
  availability: {
    available: true,
    label: {
      en: "Available for Internships & Collaborations",
      id: "Terbuka untuk Magang & Kolaborasi",
    },
  },
  location: {
    en: "Bandung, Indonesia",
    id: "Bandung, Indonesia",
  },
};
