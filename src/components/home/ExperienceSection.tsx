import { Link } from 'react-router-dom';
import { ArrowUpRight, Briefcase, Calendar, CheckCircle2, Info, MapPin } from 'lucide-react';
import { PROFESSIONAL_EXPERIENCES } from '../../data/profile';
import { SectionHeading } from '../common/SectionHeading';
import { GitHubBrandIcon, TechToolIcon } from '../icons/TechIcons';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-y border-slate-200/80 bg-slate-50/70 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-navy-900/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Expériences Professionnelles & Stages"
          title="Immersion bureau d'études et terrain industriel"
          description="Parcours professionnalisant alliant études réglementaires CFO/CFA en bureau d'études, ingénierie photovoltaïque hybride et maintenance d'installations électriques industrielles."
        />

        <div className="relative space-y-8 before:absolute before:bottom-4 before:left-5 before:top-4 before:hidden before:w-px before:bg-slate-200 md:before:block dark:before:bg-slate-800">
          {PROFESSIONAL_EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="relative md:pl-14"
            >
              <div
                aria-hidden="true"
                className="absolute left-2.5 top-7 hidden h-5 w-5 items-center justify-center rounded-full border-2 border-brand-600 bg-white md:flex dark:border-brand-400 dark:bg-navy-950"
              >
                <span className="h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400" />
              </div>

              <div className="card-wow rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 dark:border-slate-800 dark:bg-navy-900">
                <div className="flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between dark:border-slate-800">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-2.5 py-1 font-mono text-xs font-semibold text-brand-700 dark:bg-brand-600/20 dark:text-brand-400">
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.company}
                      </span>
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-navy-800 dark:text-slate-300">
                        {exp.type}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex shrink-0 flex-col gap-1 text-xs text-slate-500 sm:items-end dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-slate-700 dark:text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {exp.missions.map((m) => (
                    <li
                      key={m}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tools.map((tool) => (
                      <span
                        key={tool}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200"
                      >
                        <TechToolIcon name={tool} className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {exp.githubUrl && (
                      <a
                        href={exp.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-100 dark:hover:border-brand-400"
                      >
                        <GitHubBrandIcon className="h-3.5 w-3.5" />
                        Dépôt GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {exp.relatedProjectSlug && (
                      <Link
                        to={`/projects/${exp.relatedProjectSlug}`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-700"
                      >
                        Consulter la galerie & fiche projet
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>

                <p className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-500 dark:bg-navy-950/70 dark:text-slate-400">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600 dark:text-brand-400" />
                  <span>{exp.sourceNote}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
