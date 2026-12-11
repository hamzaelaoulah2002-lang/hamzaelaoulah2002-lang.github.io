import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Filter,
  LayoutGrid,
  List,
  RotateCcw,
  Rows3,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ProjectPriority, ProjectSemester } from '../types/portfolio';
import {
  extractUniqueDomains,
  extractUniqueTools,
  filterAndSortProjects,
  ProjectSortOption,
} from '../utils/filters';
import { ProjectCard } from '../components/projects/ProjectCard';
import { SITE_CONFIG } from '../config/site';

const SEMESTERS: Array<'ALL' | ProjectSemester> = ['ALL', 'Stage Pro', 'S5', 'S4', 'S3', 'S1'];
const p1Count = PROJECTS.filter((p) => p.priority === 'P1').length;
const p2Count = PROJECTS.filter((p) => p.priority === 'P2').length;
const PRIORITIES: Array<{ value: 'ALL' | ProjectPriority; label: string }> = [
  { value: 'ALL', label: `Tous (${PROJECTS.length})` },
  { value: 'P1', label: `Phares & Stages (${p1Count})` },
  { value: 'P2', label: `Spécialisés (${p2Count})` },
];

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [priority, setPriority] = useState<'ALL' | ProjectPriority>(
    (searchParams.get('priority') as 'ALL' | ProjectPriority) || 'ALL'
  );
  const [semester, setSemester] = useState<'ALL' | ProjectSemester>(
    (searchParams.get('semester') as 'ALL' | ProjectSemester) || 'ALL'
  );
  const [domain, setDomain] = useState<string>(searchParams.get('domain') ?? 'ALL');
  const [tool, setTool] = useState<string>(searchParams.get('tool') ?? 'ALL');
  const [sort, setSort] = useState<ProjectSortOption>('relevance');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable');

  useEffect(() => {
    document.title = `Bibliothèque de Projets (${PROJECTS.length}) | ${SITE_CONFIG.fullName}`;
    window.scrollTo({ top: 0 });
  }, []);

  // Sync URL params when navigated from SkillsMatrix or GlobalSearch
  useEffect(() => {
    const qParam = searchParams.get('q');
    const toolParam = searchParams.get('tool');
    const domParam = searchParams.get('domain');
    if (qParam !== null) setQuery(qParam);
    if (toolParam !== null) setTool(toolParam);
    if (domParam !== null) setDomain(domParam);
  }, [searchParams]);

  const domains = useMemo(() => extractUniqueDomains(PROJECTS), []);
  const tools = useMemo(() => extractUniqueTools(PROJECTS), []);

  const filteredProjects = useMemo(
    () =>
      filterAndSortProjects(PROJECTS, {
        query,
        priority,
        semester,
        domain,
        tool,
        sort,
      }),
    [query, priority, semester, domain, tool, sort]
  );

  const hasActiveFilters =
    query.trim() !== '' ||
    priority !== 'ALL' ||
    semester !== 'ALL' ||
    domain !== 'ALL' ||
    tool !== 'ALL';

  const resetAll = () => {
    setQuery('');
    setPriority('ALL');
    setSemester('ALL');
    setDomain('ALL');
    setTool('ALL');
    setSort('relevance');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-white pb-20 dark:bg-navy-950">
      {/* Header Banner */}
      <div className="border-b border-slate-200 bg-slate-50/80 py-12 engineering-grid dark:border-slate-800 dark:bg-navy-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
            <span className="rounded bg-brand-50 px-2 py-0.5 dark:bg-brand-600/20">
              BIBLIOTHÈQUE INGÉNIEUR
            </span>
            <span>S1 → S5 + Stage Entreprise</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Mes projets techniques & réalisations
          </h1>
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            Sélection rigoureuse de mes {PROJECTS.length} réalisations majeures et stages en entreprise (GETB Ingénierie, GREENTHERM & projets phares ENSET Mohammedia). Filtrez par semestre, domaine ou logiciel pour explorer les plans AutoCAD, rendus DIALux 3D, schémas Caneco BT, simulations et maquette 3D interactive.
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:p-5 dark:border-slate-800 dark:bg-navy-900">
          {/* Row 1: Search + Priority Pills */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Rechercher dans les projets"
                placeholder="Recherche instantanée (ex. PVsyst, Boost, V2G, Smart Meter, PowerWorld, S7-300, KiCad...)"
                className="w-full rounded-xl border border-slate-300 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-600/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {PRIORITIES.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    priority === p.value
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-500/50 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Row 2: Dropdown filters + Sort + Layout/Density */}
          <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-5 dark:border-slate-800">
            <div>
              <label
                htmlFor="filter-semester"
                className="mb-1 flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
              >
                <Filter className="h-3 w-3" />
                Semestre
              </label>
              <select
                id="filter-semester"
                value={semester}
                onChange={(e) => setSemester(e.target.value as 'ALL' | ProjectSemester)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-brand-600 focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
              >
                {SEMESTERS.map((s) => (
                  <option key={s} value={s}>
                    {s === 'ALL' ? 'Tous les semestres' : s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-domain"
                className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
              >
                Domaine technique
              </label>
              <select
                id="filter-domain"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-brand-600 focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
              >
                <option value="ALL">Tous les domaines</option>
                {domains.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-tool"
                className="mb-1 block font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
              >
                Logiciel / Technologie
              </label>
              <select
                id="filter-tool"
                value={tool}
                onChange={(e) => setTool(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-brand-600 focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
              >
                <option value="ALL">Tous les outils</option>
                {tool !== 'ALL' && !tools.includes(tool) && (
                  <option value={tool}>{tool} (filtre actif)</option>
                )}
                {tools.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-sort"
                className="mb-1 flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
              >
                <SlidersHorizontal className="h-3 w-3" />
                Trier par
              </label>
              <select
                id="filter-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as ProjectSortOption)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-brand-600 focus:outline-none dark:border-slate-700 dark:bg-navy-950 dark:text-slate-100"
              >
                <option value="relevance">Pertinence professionnelle</option>
                <option value="newest">Plus récent (S5 → S1)</option>
                <option value="documentation">Niveau de documentation</option>
                <option value="alphabetical">Ordre alphabétique (A–Z)</option>
              </select>
            </div>

            <div className="flex flex-col justify-end">
              <div className="flex items-center justify-between gap-2">
                <div
                  role="group"
                  aria-label="Vue grille ou liste"
                  className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-navy-950"
                >
                  <button
                    type="button"
                    onClick={() => setLayout('grid')}
                    aria-label="Affichage en grille"
                    className={`rounded-lg p-1.5 transition ${
                      layout === 'grid'
                        ? 'bg-white text-brand-600 shadow-sm dark:bg-navy-800 dark:text-brand-400'
                        : 'text-slate-500'
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayout('list')}
                    aria-label="Affichage en liste"
                    className={`rounded-lg p-1.5 transition ${
                      layout === 'list'
                        ? 'bg-white text-brand-600 shadow-sm dark:bg-navy-800 dark:text-brand-400'
                        : 'text-slate-500'
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setDensity((d) => (d === 'comfortable' ? 'compact' : 'comfortable'))
                  }
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-700 transition hover:border-brand-600 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-200"
                >
                  <Rows3 className="h-3.5 w-3.5" />
                  <span>{density === 'comfortable' ? 'Confort' : 'Compact'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Results bar & reset */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
            <p>
              <strong className="font-mono text-slate-900 dark:text-white">
                {filteredProjects.length}
              </strong>{' '}
              projet{filteredProjects.length > 1 ? 's' : ''} affiché
              {filteredProjects.length > 1 ? 's' : ''} sur {PROJECTS.length}
              {tool !== 'ALL' && (
                <span className="ml-2 rounded bg-brand-50 px-2 py-0.5 font-mono text-brand-700 dark:bg-brand-600/20 dark:text-brand-400">
                  Outil : {tool}
                </span>
              )}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline dark:text-brand-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Réinitialiser les filtres
              </button>
            )}
          </div>
        </div>

        {/* Projects List / Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center dark:border-slate-700 dark:bg-navy-900/40">
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              Aucun projet ne correspond à ces critères.
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Essayez d&apos;élargir votre recherche ou de réinitialiser les filtres actifs.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Afficher tous les projets
            </button>
          </div>
        ) : layout === 'list' ? (
          <div className="mt-8 space-y-4">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                layout="list"
                density={density}
              />
            ))}
          </div>
        ) : (
          <div
            className={`mt-8 grid gap-6 ${
              density === 'compact'
                ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                layout="grid"
                density={density}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
