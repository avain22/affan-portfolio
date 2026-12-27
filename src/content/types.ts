import type { LocalizedText } from "@/i18n/config";

export interface LocalizedList {
  en: string[];
  id: string[];
}

export interface ProfileConfig {
  fullName: string;
  displayName: string;
  brandMark: string;
  tagline: LocalizedText;
  professionalTitle: LocalizedText;
  positioning: LocalizedText;
  biography: LocalizedList;
  email: string | null;
  linkedinUrl: string | null;
  githubUrl: string | null;
  cvUrl: string | null;
  profileImage: string;
  availability: {
    available: boolean;
    label: LocalizedText;
  };
  location: LocalizedText;
}

export type ProjectCategory =
  | "software-development"
  | "data-analytics"
  | "web-development"
  | "academic-projects";

export type ProjectStatus =
  | "planned"
  | "concept"
  | "in-progress"
  | "previous-experience"
  | "completed";

export interface ProjectEntry {
  id: string;
  slug: string;
  number: string;
  title: LocalizedText;
  category: ProjectCategory;
  status: ProjectStatus;
  shortDescription: LocalizedText;
  technologies: string[];
  thumbnail: string;
  thumbnailAlt: LocalizedText;
  verificationNotice?: LocalizedText;
  details: {
    overview: LocalizedText;
    problemStatement: LocalizedText;
    objectives: LocalizedList;
    proposedSolution: LocalizedText;
    technicalApproach: LocalizedList;
    implementation: LocalizedText;
    results: LocalizedList | null;
    lessonsLearned: LocalizedList;
  };
  links: {
    github: string | null;
    githubIsProfileFallback?: boolean;
    githubPrivate?: boolean;
    liveDemo: string | null;
  };
}

export type SkillStage = "foundational" | "developing" | "practical" | "exploring";

export interface SkillItem {
  id: string;
  name: LocalizedText;
  stage: SkillStage;
  note: LocalizedText;
  relatedProjectSlugs: string[];
}

export interface SkillCategory {
  id: string;
  code: string;
  title: LocalizedText;
  description: LocalizedText;
  items: SkillItem[];
}

export interface LearningFocusItem {
  id: string;
  name: LocalizedText;
  focus: LocalizedText;
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  position: LocalizedText;
  period: LocalizedText;
  isPlaceholder: boolean;
  summary: LocalizedText;
  responsibilities: LocalizedList;
  contributions: LocalizedList;
  achievements: LocalizedList;
  images: { src: string; alt: LocalizedText }[];
}

export interface JourneyMilestone {
  id: string;
  year: string;
  phase: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  focusTags: string[];
}
