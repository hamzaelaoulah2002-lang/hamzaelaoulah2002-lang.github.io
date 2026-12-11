import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SITE_CONFIG } from '../config/site';
import {
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  PROFESSIONAL_EXPERIENCES,
} from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';
import {
  extractUniqueDomains,
  extractUniqueTools,
  filterAndSortProjects,
} from '../utils/filters';
import { computeVerifiedMetrics } from '../utils/metrics';
import { buildContactVCard } from '../utils/vcard';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

function assertPublicAssetExists(webPath: string) {
  expect(webPath.startsWith('/'), `Path must start with '/': ${webPath}`).toBe(true);
  const absPath = path.join(PUBLIC_DIR, webPath.slice(1));
  expect(fs.existsSync(absPath), `Missing public asset: ${absPath}`).toBe(true);
  const stat = fs.statSync(absPath);
  expect(stat.size, `Empty public asset (0 bytes): ${absPath}`).toBeGreaterThan(0);
}

describe('Portfolio Data & Filesystem Integrity', () => {
  it('contains 8 curated flagship projects & internships with unique IDs, slugs, and valid rankings', () => {
    expect(PROJECTS.length).toBe(8);

    const ids = new Set<string>();
    const slugs = new Set<string>();
    const ranks = new Set<number>();

    for (const project of PROJECTS) {
      expect(ids.has(project.id), `Duplicate id: ${project.id}`).toBe(false);
      expect(slugs.has(project.slug), `Duplicate slug: ${project.slug}`).toBe(false);
      expect(ranks.has(project.priorityRank), `Duplicate rank: ${project.priorityRank}`).toBe(false);

      ids.add(project.id);
      slugs.add(project.slug);
      ranks.add(project.priorityRank);

      expect(project.title.trim().length).toBeGreaterThan(5);
      expect(project.summary.trim().length).toBeGreaterThan(20);
      expect(project.objectives.length).toBeGreaterThan(0);
      expect(project.methodology.length).toBeGreaterThan(0);
      expect(project.tools.length).toBeGreaterThan(0);
      expect(project.results.length).toBeGreaterThan(0);
      expect(project.domains.length).toBeGreaterThan(0);
      expect(project.documents.length).toBe(0);
      expect(project.gallery.length).toBeGreaterThanOrEqual(4);
      expect(project.documentationLevel).toBeGreaterThanOrEqual(1);
      expect(project.documentationLevel).toBeLessThanOrEqual(5);
    }

    expect(PROJECTS.filter((p) => p.priority === 'P1').length).toBe(7);
    expect(PROJECTS.filter((p) => p.priority === 'P2').length).toBe(1);
    expect(PROJECTS.some((p) => p.slug === 'pfa-getb-villa-cfo-cfa')).toBe(true);
    expect(PROJECTS.find((p) => p.slug === 'station-meteo-esp32')?.interactive3D).toBe('weather-station');
  });

  it('verifies every cover image, gallery image, and document exists and is non-empty in public/', () => {
    assertPublicAssetExists(SITE_CONFIG.portrait);
    assertPublicAssetExists('/images/hero-grid-bg.jpg');

    for (const project of PROJECTS) {
      assertPublicAssetExists(project.coverImage);

      for (const item of project.gallery) {
        assertPublicAssetExists(item.src);
        expect(item.caption.trim().length).toBeGreaterThan(3);
      }

      for (const doc of project.documents) {
        assertPublicAssetExists(doc.path);
        expect(doc.title.trim().length).toBeGreaterThan(2);
      }
    }

    for (const cert of CERTIFICATIONS) {
      assertPublicAssetExists(cert.previewImage);
      assertPublicAssetExists(cert.pdfPath);
    }
  });

  it('verifies all experience relatedProjectSlug references point to real projects', () => {
    const slugSet = new Set(PROJECTS.map((p) => p.slug));
    for (const exp of PROFESSIONAL_EXPERIENCES) {
      if (exp.relatedProjectSlug) {
        expect(
          slugSet.has(exp.relatedProjectSlug),
          `Invalid relatedProjectSlug: ${exp.relatedProjectSlug}`
        ).toBe(true);
      }
    }
    expect(EDUCATION_TIMELINE.length).toBeGreaterThanOrEqual(4);
  });

  it('verifies every SkillsMatrix filterKey matches at least one project', () => {
    for (const category of SKILL_CATEGORIES) {
      for (const item of category.items) {
        if (item.filterKey) {
          const matches = filterAndSortProjects(PROJECTS, {
            query: '',
            priority: 'ALL',
            semester: 'ALL',
            domain: 'ALL',
            tool: item.filterKey,
            sort: 'relevance',
          });
          expect(
            matches.length,
            `Skill "${item.name}" with filterKey "${item.filterKey}" matched 0 projects`
          ).toBeGreaterThan(0);
        }
      }
    }
  });
});

describe('Project Filtering, Sorting & Verified Metrics', () => {
  it('supports accent-insensitive full-text search', () => {
    const res1 = filterAndSortProjects(PROJECTS, {
      query: 'zenata',
      priority: 'ALL',
      semester: 'ALL',
      domain: 'ALL',
      tool: 'ALL',
      sort: 'relevance',
    });
    expect(res1.some((p) => p.slug === 'microgrid-zenata')).toBe(true);

    const res2 = filterAndSortProjects(PROJECTS, {
      query: 'eclairage',
      priority: 'ALL',
      semester: 'ALL',
      domain: 'ALL',
      tool: 'ALL',
      sort: 'relevance',
    });
    expect(res2.some((p) => p.slug === 'pfa-getb-villa-cfo-cfa')).toBe(true);
  });

  it('filters correctly by priority, semester, domain, and tool', () => {
    const p1 = filterAndSortProjects(PROJECTS, {
      query: '',
      priority: 'P1',
      semester: 'ALL',
      domain: 'ALL',
      tool: 'ALL',
      sort: 'relevance',
    });
    expect(p1.length).toBe(7);

    const stage = filterAndSortProjects(PROJECTS, {
      query: '',
      priority: 'ALL',
      semester: 'Stage Pro',
      domain: 'ALL',
      tool: 'ALL',
      sort: 'relevance',
    });
    expect(stage.length).toBe(2);
    expect(stage.map((p) => p.slug)).toContain('pfa-getb-villa-cfo-cfa');
    expect(stage.map((p) => p.slug)).toContain('pv-hybride-light-mall');

    const pvsyst = filterAndSortProjects(PROJECTS, {
      query: '',
      priority: 'ALL',
      semester: 'ALL',
      domain: 'ALL',
      tool: 'PVsyst',
      sort: 'relevance',
    });
    expect(pvsyst.length).toBeGreaterThanOrEqual(2);
  });

  it('sorts by relevance, newest, documentation, and alphabetical', () => {
    const byRelevance = filterAndSortProjects(PROJECTS, {
      query: '',
      priority: 'ALL',
      semester: 'ALL',
      domain: 'ALL',
      tool: 'ALL',
      sort: 'relevance',
    });
    expect(byRelevance[0].priorityRank).toBe(1);

    const byNewest = filterAndSortProjects(PROJECTS, {
      query: '',
      priority: 'ALL',
      semester: 'ALL',
      domain: 'ALL',
      tool: 'ALL',
      sort: 'newest',
    });
    expect(byNewest[0].semester).toBe('S5');

    const byDoc = filterAndSortProjects(PROJECTS, {
      query: '',
      priority: 'ALL',
      semester: 'ALL',
      domain: 'ALL',
      tool: 'ALL',
      sort: 'documentation',
    });
    expect(byDoc[0].documentationLevel).toBe(5);
  });

  it('computes honest metrics matching exact data counts without inflation', () => {
    const metrics = computeVerifiedMetrics(
      PROJECTS,
      PROFESSIONAL_EXPERIENCES,
      CERTIFICATIONS
    );
    expect(metrics.totalProjects).toBe(PROJECTS.length);
    expect(metrics.featuredProjects).toBe(7);
    expect(metrics.domainsCount).toBe(extractUniqueDomains(PROJECTS).length);
    expect(metrics.toolsCount).toBe(metrics.verifiedSoftwareList.length);
    expect(metrics.toolsCount).toBeGreaterThanOrEqual(15);
    expect(extractUniqueTools(PROJECTS).length).toBeGreaterThan(20);
    expect(metrics.experiencesCount).toBe(3);
    expect(metrics.certificationsCount).toBe(4);
    expect(metrics.documentsCount).toBe(0);
  });

  it('builds a valid vCard 3.0 payload with real user contact details', () => {
    const vcard = buildContactVCard('https://hamzaelaoulah2002-lang.github.io');
    expect(vcard).toContain('BEGIN:VCARD');
    expect(vcard).toContain('VERSION:3.0');
    expect(vcard).toContain('FN:Hamza EL-AOULA');
    expect(vcard).toContain('EMAIL;TYPE=INTERNET:hamzaelaoulah2002@gmail.com');
    expect(vcard).toContain('TEL;TYPE=CELL,VOICE:+212678194575');
    expect(vcard).toContain('URL:https://hamzaelaoulah2002-lang.github.io');
    expect(vcard).toContain('END:VCARD');
  });
});
