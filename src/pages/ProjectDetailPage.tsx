import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calculator,
  Check,
  CheckCircle2,
  Cpu,
  Images,
  Layers,
  Lightbulb,
  Share2,
  Target,
  Users,
  Wrench,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { SITE_CONFIG } from '../config/site';
import { LightboxModal } from '../components/common/LightboxModal';
import { GitHubBrandIcon, TechToolIcon } from '../components/icons/TechIcons';
import { NotFoundPage } from './NotFoundPage';

const WeatherStation3DViewer = lazy(() =>
  import('../components/projects/WeatherStation3DViewer').then((m) => ({
    default: m.WeatherStation3DViewer,
  }))
);

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [sharedCopied, setSharedCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (project) {
      document.title = `${project.shortTitle} | ${SITE_CONFIG.fullName}`;
    }
  }, [project]);

  if (!project) {
    return <NotFoundPage />;
  }

  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject = projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({
          title: project.title,
          text: project.summary,
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setSharedCopied(true);
      setTimeout(() => setSharedCopied(false), 2400);
    } catch {
      // user cancelled or clipboard blocked
    }
  };

  return (
    <article className="min-h-screen bg-white pb-20 dark:bg-navy-950">
      {/* Top Technical Header */}
      <div className="border-b border-slate-200 bg-slate-50/80 py-10 engineering-grid dark:border-slate-800 dark:bg-navy-900/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour aux projets
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-brand-600 dark:bg-brand-600 dark:hover:bg-brand-500"
                >
                  <GitHubBrandIcon className="h-3.5 w-3.5" />
                  Dépôt GitHub
                </a>
              )}
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200"
              >
                {sharedCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Lien copié !
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" />
                    Partager ce dossier
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded-md bg-brand-600 px-2.5 py-1 font-semibold text-white">
              {project.semester}
            </span>
            <span className="rounded-md bg-navy-900 px-2.5 py-1 font-semibold text-white dark:bg-slate-700">
              {project.category}
            </span>
            <span className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-slate-700 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-300">
              {project.year}
            </span>
            <span className="rounded-md bg-brand-50 px-2.5 py-1 font-semibold text-brand-700 dark:bg-brand-600/20 dark:text-brand-400">
              {project.domain}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {project.title}
          </h1>

          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
            {project.summary}
          </p>

          {/* Context metadata */}
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
            <span>
              <strong className="text-slate-900 dark:text-white">Contexte :</strong>{' '}
              {project.courseOrContext}
            </span>
            {project.supervision && (
              <span>
                <strong className="text-slate-900 dark:text-white">Encadrement :</strong>{' '}
                {project.supervision}
              </span>
            )}
            {project.team && (
              <span className="inline-flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                <strong className="text-slate-900 dark:text-white">Réalisation :</strong>{' '}
                {project.team}
              </span>
            )}
          </div>

          {/* Executive Metrics Strip */}
          {project.metrics.length > 0 && (
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-navy-900"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {m.label}
                  </p>
                  <p className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        {/* Interactive 3D Model OR Hero Visual */}
        {project.interactive3D === 'weather-station' ? (
          <Suspense
            fallback={
              <div className="flex h-[440px] items-center justify-center rounded-3xl border border-slate-200 bg-slate-50 font-mono text-xs text-slate-500 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-400">
                Chargement de la maquette 3D interactive ESP32…
              </div>
            }
          >
            <WeatherStation3DViewer />
          </Suspense>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-card dark:border-slate-800 dark:bg-navy-900">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="group relative block w-full overflow-hidden text-left"
            >
              <img
                src={project.coverImage}
                alt={project.title}
                className="max-h-[480px] w-full bg-white object-contain dark:bg-navy-950"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-xl bg-navy-950/80 px-3.5 py-2 text-xs font-medium text-white backdrop-blur transition group-hover:bg-brand-600">
                <Images className="h-3.5 w-3.5" />
                Agrandir ({project.gallery.length} visuel{project.gallery.length > 1 ? 's' : ''})
              </span>
            </button>
          </div>
        )}

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Detailed Engineering Breakdown */}
          <div className="space-y-8 lg:col-span-8">
            {/* Technical Gallery right near the top for instant recruiter visual impact */}
            {project.gallery.length > 0 && (
              <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 dark:border-slate-800 dark:bg-navy-900">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-brand-600 dark:text-brand-400">
                    <Images className="h-5 w-5" />
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                      Galerie technique, plans & rendus ({project.gallery.length})
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-slate-400">Cliquer pour zoomer</span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {project.gallery.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 text-left transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-md dark:border-slate-800 dark:bg-navy-950"
                    >
                      <div className="h-52 w-full overflow-hidden bg-white dark:bg-navy-900">
                        <img
                          src={img.src}
                          alt={img.caption}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <p className="p-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {img.caption}
                      </p>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Problem & Objectives */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 dark:border-slate-800 dark:bg-navy-900">
              <div className="flex items-center gap-2.5 text-brand-600 dark:text-brand-400">
                <Target className="h-5 w-5" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Problématique & Objectifs
                </h2>
              </div>
              <p className="mt-4 rounded-2xl border border-brand-100 bg-brand-50/60 p-4 text-sm leading-relaxed text-slate-800 dark:border-brand-500/20 dark:bg-brand-600/10 dark:text-slate-200">
                {project.problemStatement}
              </p>
              <ul className="mt-5 space-y-2.5">
                {project.objectives.map((obj) => (
                  <li
                    key={obj}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Architecture & Methodology */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 dark:border-slate-800 dark:bg-navy-900">
              <div className="flex items-center gap-2.5 text-brand-600 dark:text-brand-400">
                <Layers className="h-5 w-5" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Architecture du système & Méthodologie
                </h2>
              </div>

              <div className="mt-5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Architecture technique
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.architecture.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-navy-950/60 dark:text-slate-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Démarche & Méthodologie
                </h3>
                <ol className="mt-3 space-y-2.5">
                  {project.methodology.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-navy-900 font-mono text-[11px] font-bold text-white dark:bg-brand-600">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* Calculations & Results */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 dark:border-slate-800 dark:bg-navy-900">
              <div className="flex items-center gap-2.5 text-brand-600 dark:text-brand-400">
                <Calculator className="h-5 w-5" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Calculs, Dimensionnements & Résultats obtenus
                </h2>
              </div>

              {project.calculations.length > 0 && (
                <div className="mt-5">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Dimensionnements & vérifications clés
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {project.calculations.map((calc) => (
                      <li
                        key={calc}
                        className="rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-navy-950 dark:text-slate-200"
                      >
                        {calc}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-6">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Résultats validés
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.results.map((res) => (
                    <li
                      key={res}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Challenges & Solutions */}
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 dark:border-slate-800 dark:bg-navy-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Difficultés rencontrées & Solutions techniques
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-4 dark:border-amber-900/50 dark:bg-amber-950/30">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    <AlertTriangle className="h-4 w-4" />
                    Contraintes & Défis
                  </div>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.challenges.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    <Lightbulb className="h-4 w-4" />
                    Solutions mises en œuvre
                  </div>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {project.solutions.map((s) => (
                      <li key={s}>• {s}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          {/* Right Sidebar: Tools, GitHub Repository, Recruiter Value */}
          <aside className="space-y-6 lg:col-span-4">
            {/* Software & Technologies */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-navy-900">
              <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400">
                <Wrench className="h-5 w-5" />
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Logiciels & Technologies
                </h2>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <Link
                    key={tool}
                    to={`/projects?tool=${encodeURIComponent(tool)}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-700 transition hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200 dark:hover:border-brand-400"
                  >
                    <TechToolIcon name={tool} className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                    {tool}
                  </Link>
                ))}
              </div>
            </div>

            {/* Verified GitHub Repository Card (when available) */}
            {project.githubUrl && (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-navy-900">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <GitHubBrandIcon className="h-5 w-5" />
                  <h2 className="text-base font-bold">Code & Documentation GitHub</h2>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Consultez la présentation technique, la méthodologie et les ressources publiées sur mon dépôt GitHub officiel.
                </p>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-600 dark:bg-brand-600 dark:hover:bg-brand-500"
                >
                  <GitHubBrandIcon className="h-4 w-4" />
                  Ouvrir le dépôt GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}

            {/* Recruiter Insight */}
            <div className="rounded-3xl border border-navy-900/10 bg-navy-900 p-6 text-white dark:border-slate-800 dark:bg-navy-900">
              <div className="flex items-center gap-2 text-brand-400">
                <Cpu className="h-5 w-5" />
                <h2 className="text-sm font-bold uppercase tracking-wider">
                  Intérêt Recruteur
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {project.recruiterValue}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-xs text-slate-300">
                <span>Galerie visuelle</span>
                <span className="text-brand-400">{project.gallery.length} visuels vérifiés</span>
              </div>
            </div>
          </aside>
        </div>

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Navigation entre projets"
          className="mt-14 grid gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 dark:border-slate-800"
        >
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-brand-600 dark:border-slate-800 dark:bg-navy-900"
            >
              <ArrowLeft className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:-translate-x-1 group-hover:text-brand-600" />
              <div className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Projet précédent
                </span>
                <span className="mt-0.5 block truncate text-sm font-bold text-slate-900 dark:text-white">
                  {prevProject.shortTitle}
                </span>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group flex items-center justify-end gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-right transition hover:border-brand-600 dark:border-slate-800 dark:bg-navy-900"
            >
              <div className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Projet suivant
                </span>
                <span className="mt-0.5 block truncate text-sm font-bold text-slate-900 dark:text-white">
                  {nextProject.shortTitle}
                </span>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand-600" />
            </Link>
          )}
        </nav>
      </div>

      <LightboxModal
        images={project.gallery}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </article>
  );
}
