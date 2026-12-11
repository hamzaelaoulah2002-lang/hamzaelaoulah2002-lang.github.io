import { Link } from 'react-router-dom';
import { ArrowLeft, FolderKanban, ZapOff } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 py-20 engineering-grid">
      <div className="max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-card sm:p-10 dark:border-slate-800 dark:bg-navy-900">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-600/15 dark:text-brand-400">
          <ZapOff className="h-7 w-7" />
        </div>
        <p className="mt-5 font-mono text-sm font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400">
          Erreur 404 · Circuit ouvert
        </p>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
          Page introuvable
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          L&apos;adresse demandée ne correspond à aucune page ni fiche projet de ce portfolio.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour à l&apos;accueil
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-100"
          >
            <FolderKanban className="h-4 w-4" />
            Voir les projets
          </Link>
        </div>
      </div>
    </section>
  );
}
