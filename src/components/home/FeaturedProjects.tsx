import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LayoutGrid, Rows3 } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectCard } from '../projects/ProjectCard';

export function FeaturedProjects() {
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable');
  const featured = PROJECTS.slice(0, 6);

  return (
    <section id="featured-projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="Sélection Recruteur · Projets Phares"
          title="Réalisations majeures & stages d'ingénierie"
          description="Sélection ciblée des projets les plus impactants et stages en entreprise (GETB Ingénierie, GREENTHERM, Micro-réseau Zénata, Boost 12V→48V, Smart Meter, Siemens S7-300) avec leurs plans AutoCAD, rendus DIALux evo 3D, schémas Caneco BT et simulations."
          action={
            <div className="flex flex-wrap items-center gap-2.5">
              <div
                role="group"
                aria-label="Densité d'affichage des projets"
                className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-navy-900"
              >
                <button
                  type="button"
                  onClick={() => setDensity('comfortable')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                    density === 'comfortable'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-navy-800 dark:text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  Confortable
                </button>
                <button
                  type="button"
                  onClick={() => setDensity('compact')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                    density === 'compact'
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-navy-800 dark:text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400'
                  }`}
                >
                  <Rows3 className="h-3.5 w-3.5" />
                  Compact
                </button>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-600 dark:bg-brand-600 dark:hover:bg-brand-500"
              >
                <span>Voir les {PROJECTS.length} projets</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          }
        />

        <div
          className={`grid gap-6 ${
            density === 'compact'
              ? 'sm:grid-cols-2 lg:grid-cols-3'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} layout="grid" density={density} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5 sm:flex-row dark:border-slate-800 dark:bg-navy-900/70">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Découvrir la Station Météo ESP32 (modèle 3D interactif 360°) & l&apos;étude PowerWorld Load Flow
            </p>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Explorez les {PROJECTS.length} réalisations phares avec filtres par logiciel, domaine d&apos;ingénierie et galeries zoomables.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Ouvrir la bibliothèque complète
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
