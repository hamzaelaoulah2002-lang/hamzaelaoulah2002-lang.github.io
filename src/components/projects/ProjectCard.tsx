import { Link } from 'react-router-dom';
import { ArrowUpRight, Box, Layers, Sparkles } from 'lucide-react';
import { Project } from '../../types/portfolio';
import { GitHubBrandIcon, TechToolIcon } from '../icons/TechIcons';

interface ProjectCardProps {
  project: Project;
  layout?: 'grid' | 'list';
  density?: 'comfortable' | 'compact';
}

const PRIORITY_STYLE: Record<Project['priority'], { label: string; cls: string }> = {
  P1: {
    label: 'Projet Phare',
    cls: 'bg-brand-600 text-white shadow-sm dark:bg-brand-500',
  },
  P2: {
    label: 'Technique',
    cls: 'bg-navy-900 text-white dark:bg-slate-700 dark:text-slate-100',
  },
  P3: {
    label: 'Archive',
    cls: 'bg-white/90 text-slate-800 backdrop-blur-sm dark:bg-navy-900/90 dark:text-slate-200',
  },
};

export function ProjectCard({
  project,
  layout = 'grid',
  density = 'comfortable',
}: ProjectCardProps) {
  const badge = PRIORITY_STYLE[project.priority];
  const isCompact = density === 'compact';

  if (layout === 'list') {
    return (
      <Link
        to={`/projects/${project.slug}`}
        className={`group card-wow flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white sm:flex-row dark:border-slate-800 dark:bg-navy-900 ${
          isCompact ? 'p-3.5' : 'p-5'
        }`}
      >
        <div
          className={`relative shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-navy-800 ${
            isCompact ? 'h-32 sm:w-44' : 'h-44 sm:w-64'
          }`}
        >
          <img
            src={project.coverImage}
            alt={project.shortTitle}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-navy-950/20"
          />
          <span
            className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide ${badge.cls}`}
          >
            {project.priority === 'P1' && <Sparkles className="h-2.5 w-2.5" />}
            {badge.label}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700 dark:bg-navy-800 dark:text-slate-200">
                {project.semester}
              </span>
              <span>{project.year}</span>
              <span>·</span>
              <span className="font-semibold text-brand-600 dark:text-brand-400">{project.domain}</span>
              {project.category === 'Professionnel' && (
                <span className="rounded bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  Stage Entreprise
                </span>
              )}
              {project.githubUrl && (
                <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700 dark:bg-navy-800 dark:text-slate-200">
                  <GitHubBrandIcon className="h-3 w-3" />
                  GitHub
                </span>
              )}
            </div>

            <h3
              className={`mt-2 font-bold tracking-tight text-slate-900 transition group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400 ${
                isCompact ? 'text-base' : 'text-lg'
              }`}
            >
              {project.title}
            </h3>

            <p
              className={`mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 ${
                isCompact ? 'line-clamp-2' : 'line-clamp-3'
              }`}
            >
              {project.summary}
            </p>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-2.5 dark:border-slate-800/80">
            <div className="flex flex-wrap gap-1.5">
              {project.tools.slice(0, isCompact ? 4 : 6).map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700/80 dark:bg-navy-800/80 dark:text-slate-200"
                >
                  <TechToolIcon name={t} className="h-3 w-3 text-brand-600 dark:text-brand-400" />
                  {t}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400">
              Fiche détaillée
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group card-wow flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card dark:border-slate-800 dark:bg-navy-900"
    >
      <div
        className={`relative overflow-hidden bg-slate-100 dark:bg-navy-800 ${
          isCompact ? 'h-40' : 'h-52'
        }`}
      >
        <img
          src={project.coverImage}
          alt={project.shortTitle}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-navy-950/25"
        />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
          <span
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider shadow-sm ${badge.cls}`}
          >
            {project.priority === 'P1' && <Sparkles className="h-3 w-3" />}
            {badge.label}
          </span>
          <span className="rounded-lg bg-navy-950/80 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
            {project.semester} · {project.year.split(' ')[0]}
          </span>
        </div>
        {project.interactive3D && (
          <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-lg bg-brand-600/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-white shadow-sm backdrop-blur-sm">
            <Box className="h-3 w-3" />
            3D Interactif 360°
          </span>
        )}
        {project.githubUrl && (
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-navy-950/85 px-2 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
            <GitHubBrandIcon className="h-3 w-3" />
            Code GitHub
          </span>
        )}
      </div>

      <div className={`flex flex-1 flex-col ${isCompact ? 'p-4' : 'p-5'}`}>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-brand-600 dark:text-brand-400">
            <TechToolIcon name={project.domain} className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{project.domain}</span>
          </span>
          {project.category === 'Professionnel' && (
            <span className="inline-flex shrink-0 items-center rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              Stage Pro
            </span>
          )}
        </div>

        <h3
          className={`mt-2.5 font-bold tracking-tight text-slate-900 transition group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400 ${
            isCompact ? 'text-base line-clamp-2' : 'text-lg line-clamp-2'
          }`}
        >
          {project.shortTitle}
        </h3>

        {!isCompact && (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {project.summary}
          </p>
        )}

        {project.metrics.length > 0 && !isCompact && (
          <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-slate-100 bg-slate-50/90 p-2.5 dark:border-slate-800/80 dark:bg-navy-950/70">
            {project.metrics.slice(0, 2).map((m) => (
              <div key={m.label} className="min-w-0">
                <p className="truncate font-mono text-[10px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {m.label}
                </p>
                <p className="truncate font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tools.slice(0, isCompact ? 3 : 4).map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 dark:border-slate-700/80 dark:bg-navy-800/80 dark:text-slate-200"
              >
                <TechToolIcon name={t} className="h-3 w-3 text-brand-600 dark:text-brand-400" />
                {t}
              </span>
            ))}
            {project.tools.length > (isCompact ? 3 : 4) && (
              <span className="rounded-lg bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-500 dark:bg-navy-800 dark:text-slate-400">
                +{project.tools.length - (isCompact ? 3 : 4)}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-brand-600 dark:border-slate-800 dark:text-brand-400">
            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <Layers className="h-3.5 w-3.5" />
              {project.gallery.length} visuel{project.gallery.length > 1 ? 's' : ''}
            </span>
            <span className="inline-flex items-center gap-1">
              Explorer le dossier
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
