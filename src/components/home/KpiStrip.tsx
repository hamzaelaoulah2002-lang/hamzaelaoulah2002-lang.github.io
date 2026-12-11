import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'framer-motion';
import { ArrowUpRight, Briefcase, Cpu, FileCheck2, FolderKanban, Layers } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { CERTIFICATIONS, PROFESSIONAL_EXPERIENCES } from '../../data/profile';
import { computeVerifiedMetrics } from '../../utils/metrics';

function AnimatedNumber({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 24;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.max(1, Math.round(eased * target)));
      if (frame >= totalFrames) {
        setDisplay(target);
        window.clearInterval(timer);
      }
    }, 24);
    return () => window.clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{display}</span>;
}

export function KpiStrip() {
  const metrics = computeVerifiedMetrics(PROJECTS, PROFESSIONAL_EXPERIENCES, CERTIFICATIONS);

  const items = [
    {
      icon: FolderKanban,
      value: metrics.totalProjects,
      label: 'Projets phares & stages',
      detail: '2 stages entreprise + 6 projets majeurs sélectionnés',
      to: '/projects',
      isRoute: true,
    },
    {
      icon: Layers,
      value: metrics.domainsCount,
      label: 'Domaines techniques',
      detail: 'PV, Smart Grids, BT, Puissance, API, Réseaux HT',
      to: '#skills',
      isRoute: false,
    },
    {
      icon: Cpu,
      value: metrics.toolsCount,
      label: 'Logiciels & outils utilisés',
      detail: 'AutoCAD, Caneco, DIALux, PVsyst, Simulink, STEP 7…',
      to: '#stack',
      isRoute: false,
    },
    {
      icon: Briefcase,
      value: metrics.experiencesCount,
      label: 'Entreprises d’accueil',
      detail: 'GETB Ingénierie, GREENTHERM & SEPIIA SARL',
      to: '#experience',
      isRoute: false,
    },
    {
      icon: FileCheck2,
      value: metrics.certificationsCount,
      label: 'Certifications vérifiées',
      detail: 'ISO 50001, MathWorks, Cisco & EF SET B2',
      to: '#certifications',
      isRoute: false,
    },
  ];

  return (
    <section
      aria-label="Indicateurs vérifiés du portfolio"
      className="border-b border-slate-200 bg-slate-50/90 dark:border-slate-800/80 dark:bg-navy-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {items.map((item) => {
            const Icon = item.icon;
            const cardClass =
              'group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/60 hover:shadow-card-hover dark:border-slate-800 dark:bg-navy-900 dark:hover:border-brand-400/50';

            const content = (
              <>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-brand-600 to-sky-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    <AnimatedNumber target={item.value} />
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors duration-200 group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-600/15 dark:text-brand-400">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-1">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    {item.label}
                  </p>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400 opacity-0 transition group-hover:opacity-100 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                  {item.detail}
                </p>
              </>
            );

            return item.isRoute ? (
              <Link key={item.label} to={item.to} className={cardClass}>
                {content}
              </Link>
            ) : (
              <a key={item.label} href={item.to} className={cardClass}>
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
