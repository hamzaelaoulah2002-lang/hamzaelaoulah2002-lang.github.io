import { Link } from 'react-router-dom';
import { ArrowUpRight, Layers } from 'lucide-react';
import { TechToolIcon } from '../icons/TechIcons';

interface StackToolItem {
  label: string;
  category: string;
  to: string;
}

const VERIFIED_STACK_ITEMS: StackToolItem[] = [
  { label: 'DIALux evo 3D', category: 'Photométrie', to: '/projects?tool=DIALux' },
  { label: 'AutoCAD / Electrical', category: 'Plans CFO/CFA', to: '/projects?tool=AutoCAD' },
  { label: 'Caneco BT', category: 'Calculs BT', to: '/projects?tool=Caneco%20BT' },
  { label: 'PVsyst', category: 'Photovoltaïque', to: '/projects?tool=PVsyst' },
  { label: 'HOMER Pro', category: 'Micro-réseaux', to: '/projects?tool=HOMER%20Pro' },
  { label: 'MATLAB / Simulink', category: 'Simulation', to: '/projects?tool=MATLAB' },
  { label: 'Simscape Electrical', category: 'Smart Meter', to: '/projects?tool=Simscape' },
  { label: 'PowerWorld', category: 'Réseaux HT', to: '/projects?tool=PowerWorld' },
  { label: 'Siemens STEP 7', category: 'API S7-300', to: '/projects?tool=STEP%207' },
  { label: 'Festo FluidSIM', category: 'Pneumatique', to: '/projects?tool=FluidSIM' },
  { label: 'KiCad PCB', category: 'Électronique', to: '/projects?tool=KiCad' },
  { label: 'Proteus ISIS', category: 'Co-simulation', to: '/projects?tool=Proteus' },
  { label: 'Fusion 360', category: 'CAO 3D', to: '/projects?tool=Fusion%20360' },
  { label: 'Blender 3D', category: 'Rendu 3D PV', to: '/projects?tool=Blender' },
  { label: 'ESP32 / Arduino', category: 'IoT & C++', to: '/projects?tool=ESP32' },
  { label: 'Python & Excel', category: 'EMS & Bilans', to: '/projects?tool=Python' },
];

export function EngineeringStackBar() {
  return (
    <section
      id="stack"
      aria-label="Écosystème logiciel d'ingénierie"
      className="border-b border-slate-200/80 bg-white py-10 dark:border-slate-800/80 dark:bg-navy-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-brand-700 dark:text-brand-400">
            <Layers className="h-3.5 w-3.5" />
            <span>Écosystème Logiciel & Outils d&apos;Ingénierie Vérifiés</span>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Cliquez sur un logiciel pour filtrer les projets associés
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-4">
          {VERIFIED_STACK_ITEMS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="group flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/70 px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500/60 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-navy-900/70 dark:hover:border-brand-400/50 dark:hover:bg-navy-900"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-200/60 bg-white text-brand-600 shadow-sm ring-2 ring-brand-600/[0.04] transition-all duration-200 group-hover:scale-105 group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white dark:border-slate-700/80 dark:bg-navy-950 dark:text-brand-400 dark:ring-brand-400/[0.06] dark:group-hover:border-brand-500 dark:group-hover:bg-brand-500 dark:group-hover:text-white">
                <TechToolIcon name={item.label} className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-slate-900 group-hover:text-brand-700 dark:text-slate-100 dark:group-hover:text-brand-300">
                  {item.label}
                </p>
                <p className="truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  {item.category}
                </p>
              </div>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-300 transition group-hover:text-brand-600 dark:text-slate-600 dark:group-hover:text-brand-400" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
