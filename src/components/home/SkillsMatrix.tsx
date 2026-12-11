import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Code2,
  Cpu,
  LayoutGrid,
  Microchip,
  Network,
  Sliders,
  Sun,
  Zap,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/skills';
import { SkillLevel } from '../../types/portfolio';
import { SectionHeading } from '../common/SectionHeading';
import { TechToolIcon } from '../icons/TechIcons';

const ICONS: Record<string, typeof Zap> = {
  Zap,
  Sun,
  Network,
  Cpu,
  Sliders,
  Microchip,
  Code2,
};

const LEVEL_META: Record<SkillLevel, { badgeCls: string; segments: number }> = {
  'Pratiqué en projet & stage': {
    badgeCls:
      'bg-brand-50 text-brand-700 border-brand-200 dark:bg-brand-600/15 dark:text-brand-300 dark:border-brand-500/30',
    segments: 3,
  },
  'Utilisé en projets académiques & TP': {
    badgeCls:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-navy-800 dark:text-slate-200 dark:border-slate-700',
    segments: 2,
  },
  'Connaissances académiques': {
    badgeCls:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60',
    segments: 1,
  },
};

export function SkillsMatrix() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const visibleCategories =
    selectedCategory === 'ALL'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Compétences Techniques & Logiciels"
          title="Matrice de compétences vérifiées par réalisations"
          description="Approche honnête et transparente : chaque outil ou domaine distingue les compétences pratiquées en projet ou stage, les outils mobilisés en TP académiques et les socles théoriques étudiés en cours."
        />

        {/* Interactive Category Tabs */}
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              selectedCategory === 'ALL'
                ? 'bg-brand-600 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-500/60 hover:text-brand-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-200'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Toutes ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = ICONS[cat.icon] ?? Zap;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-500/60 hover:text-brand-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{cat.title.split('&')[0].trim()}</span>
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-xs dark:border-slate-800 dark:bg-navy-900/60">
          <span className="font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Niveaux d&apos;usage vérifiés :
          </span>
          {(Object.keys(LEVEL_META) as SkillLevel[]).map((lvl) => (
            <span
              key={lvl}
              className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1 font-medium ${LEVEL_META[lvl].badgeCls}`}
            >
              <span className="inline-flex gap-0.5" aria-hidden="true">
                {[1, 2, 3].map((step) => (
                  <span
                    key={step}
                    className={`h-1.5 w-2.5 rounded-full ${
                      step <= LEVEL_META[lvl].segments
                        ? 'bg-current opacity-90'
                        : 'bg-current opacity-20'
                    }`}
                  />
                ))}
              </span>
              {lvl}
            </span>
          ))}
        </div>

        <div className={`grid gap-6 ${visibleCategories.length === 1 ? 'grid-cols-1' : 'md:grid-cols-2'}`}>
          {visibleCategories.map((category) => {
            const Icon = ICONS[category.icon] ?? Zap;
            return (
              <div
                key={category.id}
                className="flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition hover:border-brand-500/40 dark:border-slate-800 dark:bg-navy-900"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-600/10 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`mt-5 grid gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 ${
                    visibleCategories.length === 1 ? 'md:grid-cols-2' : 'grid-cols-1'
                  }`}
                >
                  {category.items.map((item) => {
                    const meta = LEVEL_META[item.level];
                    return (
                      <div
                        key={item.name}
                        className="group rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 transition hover:border-brand-500/50 hover:bg-white dark:border-slate-800/80 dark:bg-navy-950/60 dark:hover:bg-navy-950"
                      >
                        <div className="flex items-start gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-200/60 bg-white text-brand-600 shadow-sm ring-2 ring-brand-600/[0.04] transition-all duration-200 group-hover:scale-105 group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white dark:border-slate-700/80 dark:bg-navy-900 dark:text-brand-400">
                            <TechToolIcon name={item.name} className="h-5 w-5" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-sm font-bold text-slate-900 dark:text-white">
                                {item.name}
                              </span>
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${meta.badgeCls}`}
                              >
                                <span className="inline-flex gap-0.5" aria-hidden="true">
                                  {[1, 2, 3].map((step) => (
                                    <span
                                      key={step}
                                      className={`h-1.5 w-2 rounded-full ${
                                        step <= meta.segments
                                          ? 'bg-current opacity-90'
                                          : 'bg-current opacity-20'
                                      }`}
                                    />
                                  ))}
                                </span>
                                {item.level}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                              {item.evidence}
                            </p>
                            {item.filterKey && (
                              <Link
                                to={`/projects?tool=${encodeURIComponent(item.filterKey)}`}
                                className="mt-2.5 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-brand-600 hover:underline dark:text-brand-400"
                              >
                                Voir les projets associés
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
