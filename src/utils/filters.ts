import { Project, ProjectPriority, ProjectSemester } from '../types/portfolio';

export type ProjectSortOption = 'relevance' | 'newest' | 'documentation' | 'alphabetical';

export interface ProjectFilterState {
  query: string;
  priority: 'ALL' | ProjectPriority;
  semester: 'ALL' | ProjectSemester;
  domain: string;
  tool: string;
  sort: ProjectSortOption;
}

const SEMESTER_ORDER: Record<ProjectSemester, number> = {
  S5: 6,
  'Stage Pro': 5,
  S4: 4,
  S3: 3,
  S2: 2,
  S1: 1,
};

export function normalizeSearch(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function filterAndSortProjects(
  projects: Project[],
  state: ProjectFilterState
): Project[] {
  const q = normalizeSearch(state.query.trim());

  const filtered = projects.filter((p) => {
    if (state.priority !== 'ALL' && p.priority !== state.priority) return false;
    if (state.semester !== 'ALL' && p.semester !== state.semester) return false;
    if (state.domain !== 'ALL' && !p.domains.includes(state.domain)) return false;
    if (
      state.tool !== 'ALL' &&
      !p.tools.some((t) => normalizeSearch(t).includes(normalizeSearch(state.tool)))
    ) {
      return false;
    }

    if (q) {
      const haystack = normalizeSearch(
        [
          p.title,
          p.shortTitle,
          p.summary,
          p.courseOrContext,
          p.domain,
          ...p.domains,
          ...p.tools,
          ...p.results,
          ...p.calculations,
          p.semester,
          p.category,
        ].join(' ')
      );
      return haystack.includes(q);
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (state.sort) {
      case 'relevance':
        return a.priorityRank - b.priorityRank;
      case 'newest':
        return (
          SEMESTER_ORDER[b.semester] - SEMESTER_ORDER[a.semester] ||
          a.priorityRank - b.priorityRank
        );
      case 'documentation':
        return (
          b.documentationLevel - a.documentationLevel ||
          a.priorityRank - b.priorityRank
        );
      case 'alphabetical':
        return a.title.localeCompare(b.title, 'fr');
      default:
        return a.priorityRank - b.priorityRank;
    }
  });
}

export function extractUniqueDomains(projects: Project[]): string[] {
  const set = new Set<string>();
  for (const p of projects) {
    for (const d of p.domains) {
      set.add(d);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b, 'fr'));
}

export function extractUniqueTools(projects: Project[]): string[] {
  const counts = new Map<string, number>();
  for (const p of projects) {
    for (const t of p.tools) {
      counts.set(t, (counts.get(t) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fr'))
    .map(([tool]) => tool);
}
