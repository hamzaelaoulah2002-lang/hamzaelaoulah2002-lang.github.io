import { CertificationItem, ExperienceItem, Project } from '../types/portfolio';
import { extractUniqueDomains, normalizeSearch } from './filters';

/**
 * Canonical engineering software and technical platforms verified across
 * Hamza EL-AOULA's projects and professional experiences. Each entry is only
 * counted if matched in the supplied projects or experiences data.
 */
const CANONICAL_SOFTWARE_MATCHERS: Array<{ label: string; patterns: string[] }> = [
  { label: 'AutoCAD / AutoCAD Electrical', patterns: ['autocad'] },
  { label: 'Caneco BT', patterns: ['caneco bt'] },
  { label: 'DIALux evo', patterns: ['dialux'] },
  { label: 'PVsyst', patterns: ['pvsyst'] },
  { label: 'HOMER Pro', patterns: ['homer pro'] },
  { label: 'MATLAB / Simulink', patterns: ['matlab', 'simscape'] },
  { label: 'PowerWorld Simulator', patterns: ['powerworld'] },
  { label: 'KiCad', patterns: ['kicad'] },
  { label: 'Proteus ISIS', patterns: ['proteus'] },
  { label: 'Autodesk Fusion 360', patterns: ['fusion 360'] },
  { label: 'Blender 3D', patterns: ['blender'] },
  { label: 'Siemens STEP 7 (S7-300)', patterns: ['step 7', 's7-300', 'plcsim'] },
  { label: 'Siemens TIA Portal V18', patterns: ['tia portal'] },
  { label: 'Festo FluidSIM', patterns: ['fluidsim'] },
  { label: 'ABB RobotStudio (RAPID)', patterns: ['robotstudio'] },
  { label: 'ROS 2 Jazzy', patterns: ['ros 2'] },
  { label: 'ESP32 / Arduino (C++)', patterns: ['esp32', 'arduino'] },
  { label: 'Microchip Studio (AVR)', patterns: ['microchip studio', 'assembleur avr'] },
  { label: 'VHDL (EDA Playground)', patterns: ['vhdl', 'eda playground'] },
  { label: 'Profilab', patterns: ['profilab'] },
  { label: 'Python', patterns: ['python'] },
  { label: 'Microsoft Excel', patterns: ['excel'] },
  { label: 'LaTeX', patterns: ['latex'] },
];

export interface VerifiedPortfolioMetrics {
  totalProjects: number;
  featuredProjects: number;
  domainsCount: number;
  toolsCount: number;
  verifiedSoftwareList: string[];
  experiencesCount: number;
  certificationsCount: number;
  documentsCount: number;
}

export function computeVerifiedMetrics(
  projects: Project[],
  experiences: ExperienceItem[],
  certifications: CertificationItem[]
): VerifiedPortfolioMetrics {
  const uniqueCompanies = new Set(experiences.map((e) => e.company));
  const documentsCount = projects.reduce((acc, p) => acc + p.documents.length, 0);

  const allObservedTools = [
    ...projects.flatMap((p) => p.tools),
    ...experiences.flatMap((e) => e.tools),
  ].map(normalizeSearch);

  const verifiedSoftwareList = CANONICAL_SOFTWARE_MATCHERS.filter(({ patterns }) =>
    patterns.some((pat) => allObservedTools.some((t) => t.includes(normalizeSearch(pat))))
  ).map((m) => m.label);

  return {
    totalProjects: projects.length,
    featuredProjects: projects.filter((p) => p.priority === 'P1').length,
    domainsCount: extractUniqueDomains(projects).length,
    toolsCount: verifiedSoftwareList.length,
    verifiedSoftwareList,
    experiencesCount: uniqueCompanies.size,
    certificationsCount: certifications.length,
    documentsCount,
  };
}
