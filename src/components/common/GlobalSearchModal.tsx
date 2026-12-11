import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { filterAndSortProjects } from '../../utils/filters';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const results = useMemo(
    () =>
      filterAndSortProjects(PROJECTS, {
        query,
        priority: 'ALL',
        semester: 'ALL',
        domain: 'ALL',
        tool: 'ALL',
        sort: 'relevance',
      }).slice(0, 8),
    [query]
  );

  if (!isOpen) return null;

  const go = (slug: string) => {
    onClose();
    navigate(`/projects/${slug}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Recherche globale dans les projets"
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-navy-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <Search className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un projet, logiciel (PVsyst, KiCad, PowerWorld, TIA Portal, S4...)"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la recherche"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Aucun projet ne correspond à « {query} ».
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {results.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => go(p.slug)}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-3 py-3 text-left transition hover:bg-slate-50 dark:hover:bg-navy-800"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-brand-50 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-brand-700 dark:bg-brand-600/20 dark:text-brand-400">
                          {p.semester}
                        </span>
                        <span className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          {p.shortTitle}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
                        {p.domain} · {p.tools.slice(0, 4).join(', ')}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-500 dark:border-slate-800 dark:bg-navy-950 dark:text-slate-400">
          <span>{PROJECTS.length} projets techniques indexés</span>
          <button
            type="button"
            onClick={() => {
              onClose();
              navigate(query ? `/projects?q=${encodeURIComponent(query)}` : '/projects');
            }}
            className="font-medium text-brand-600 hover:underline dark:text-brand-400"
          >
            Ouvrir la bibliothèque complète →
          </button>
        </div>
      </div>
    </div>
  );
}
