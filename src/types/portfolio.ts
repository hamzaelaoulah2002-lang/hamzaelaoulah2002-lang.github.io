export type ProjectPriority = 'P1' | 'P2' | 'P3';

export type ProjectCategory = 'Académique' | 'Professionnel' | 'Personnel';

export type ProjectSemester = 'Stage Pro' | 'S5' | 'S4' | 'S3' | 'S2' | 'S1';

export type SkillLevel =
  | 'Pratiqué en projet & stage'
  | 'Utilisé en projets académiques & TP'
  | 'Connaissances académiques';

export interface ProjectImage {
  src: string;
  caption: string;
}

export interface ProjectDocument {
  title: string;
  path: string;
  format: 'PDF' | 'DOCX' | 'PPTX';
  pagesOrInfo: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  priority: ProjectPriority;
  priorityRank: number;
  category: ProjectCategory;
  semester: ProjectSemester;
  year: string;
  courseOrContext: string;
  supervision?: string;
  team?: string;
  domain: string;
  domains: string[];
  summary: string;
  problemStatement: string;
  objectives: string[];
  architecture: string[];
  methodology: string[];
  calculations: string[];
  tools: string[];
  results: string[];
  challenges: string[];
  solutions: string[];
  metrics: ProjectMetric[];
  coverImage: string;
  gallery: ProjectImage[];
  documents: ProjectDocument[];
  documentationLevel: 1 | 2 | 3 | 4 | 5;
  documentationNote?: string;
  recruiterValue: string;
  githubUrl?: string;
  interactive3D?: 'weather-station';
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  missions: string[];
  tools: string[];
  sourceNote: string;
  relatedProjectSlug?: string;
  githubUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  university?: string;
  location: string;
  period: string;
  status: 'En cours' | 'Obtenu' | 'Objectif';
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  details: string;
  credentialId?: string;
  verifyUrl?: string;
  previewImage: string;
  pdfPath: string;
}

export interface SkillTool {
  name: string;
  level: SkillLevel;
  evidence: string;
  filterKey?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  items: SkillTool[];
}
