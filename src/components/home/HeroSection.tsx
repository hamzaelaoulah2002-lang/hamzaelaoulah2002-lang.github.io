import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  Download,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import {
  AutoCadIcon,
  GitHubBrandIcon,
  LinkedInBrandIcon,
  PowerWorldIcon,
  PvsystIcon,
  SiemensPlcIcon,
  WhatsAppBrandIcon,
} from '../icons/TechIcons';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white blueprint-hero dark:border-slate-800/80 dark:bg-navy-950">
      {/* Subtle architectural blue light diffusion */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[560px] w-[560px] rounded-full bg-brand-600/[0.08] blur-3xl dark:bg-brand-500/[0.12]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[400px] w-[400px] rounded-full bg-brand-500/[0.06] blur-3xl dark:bg-brand-600/[0.09]"
      />

      {/* Minimalist Animated Single-Line Electrical Circuit Traces */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-50 dark:opacity-45"
        preserveAspectRatio="none"
        viewBox="0 0 1440 720"
        fill="none"
      >
        <path
          d="M0 160 H360 L405 205 H790 L835 160 H1440"
          stroke="currentColor"
          className="text-brand-600/15 dark:text-brand-400/15"
          strokeWidth="1.25"
        />
        <path
          d="M0 160 H360 L405 205 H790 L835 160 H1440"
          stroke="currentColor"
          className="text-brand-600/60 dark:text-brand-400/70 animate-circuit-flow"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M0 560 H280 L330 510 H960 L1010 560 H1440"
          stroke="currentColor"
          className="text-brand-600/10 dark:text-brand-400/12"
          strokeWidth="1.25"
        />
        <path
          d="M0 560 H280 L330 510 H960 L1010 560 H1440"
          stroke="currentColor"
          className="text-brand-500/50 dark:text-brand-400/55 animate-circuit-flow-slow"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="360" cy="160" r="3" className="fill-brand-600/35 dark:fill-brand-400/45" />
        <circle cx="835" cy="160" r="3" className="fill-brand-600/35 dark:fill-brand-400/45" />
        <circle cx="330" cy="510" r="3" className="fill-brand-600/30 dark:fill-brand-400/40" />
        <circle cx="960" cy="510" r="3" className="fill-brand-600/30 dark:fill-brand-400/40" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Identity & Primary CTAs */}
          <motion.div
            initial={{ opacity: 0.96, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200/90 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur-sm dark:border-brand-500/30 dark:bg-navy-900/90 dark:text-brand-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400" />
              </span>
              <Calendar className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
              <span>{SITE_CONFIG.availabilityBadge}</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              Hamza{' '}
              <span className="bg-gradient-to-r from-brand-700 via-brand-600 to-sky-600 bg-clip-text text-transparent dark:from-brand-400 dark:via-sky-400 dark:to-blue-300">
                EL-AOULA
              </span>
            </h1>

            <p className="mt-3.5 font-mono text-sm font-semibold tracking-tight text-brand-700 dark:text-brand-400 sm:text-base">
              {SITE_CONFIG.headline}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100/90 px-2.5 py-1 text-xs font-semibold text-slate-800 dark:bg-navy-900 dark:text-slate-200">
                <Award className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                {SITE_CONFIG.institution}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                {SITE_CONFIG.location}
              </span>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {SITE_CONFIG.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-10px_rgba(29,78,216,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-[0_14px_30px_-10px_rgba(29,78,216,0.9)]"
              >
                <span>Découvrir mes projets</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <a
                href={SITE_CONFIG.cv.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-600 hover:text-brand-600 hover:shadow-md dark:border-slate-700 dark:bg-navy-900 dark:text-slate-100 dark:hover:border-brand-400 dark:hover:text-brand-400"
              >
                <Download className="h-4 w-4" />
                <span>Télécharger mon CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100/80 hover:text-brand-600 dark:text-slate-300 dark:hover:bg-navy-900 dark:hover:text-brand-400"
              >
                Me contacter
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 pt-6 dark:border-slate-800/80">
              <span className="mr-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Réseaux :
              </span>
              <a
                href={SITE_CONFIG.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-600 hover:text-brand-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-400"
              >
                <LinkedInBrandIcon className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                LinkedIn
              </a>
              <a
                href={SITE_CONFIG.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-600 hover:text-brand-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-400"
              >
                <GitHubBrandIcon className="h-4 w-4 text-slate-900 dark:text-white" />
                GitHub
              </a>
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-600 hover:text-emerald-700 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
              >
                <WhatsAppBrandIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                WhatsApp
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-600 hover:text-brand-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-400"
              >
                <Mail className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                Email
              </a>
            </div>
          </motion.div>

          {/* Right column: Precision Engineering Dossier Bento Card */}
          <motion.div
            initial={{ opacity: 0.94, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_24px_60px_-24px_rgba(11,19,36,0.18)] backdrop-blur-md dark:border-slate-800 dark:bg-navy-900/95 dark:shadow-[0_24px_60px_-24px_rgba(29,78,216,0.28)] sm:p-7">
              {/* Top precision bar */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    DOSSIER INGÉNIEUR · GEER
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-lg border border-brand-200/80 bg-brand-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand-700 dark:border-brand-500/30 dark:bg-brand-600/15 dark:text-brand-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Bac+5 · S1–S5
                </span>
              </div>

              {/* Identity header */}
              <div className="mt-5 flex items-center gap-4">
                <div className="relative shrink-0">
                  <div className="h-24 w-24 overflow-hidden rounded-2xl border-2 border-brand-600/30 bg-slate-100 p-0.5 shadow-md dark:border-brand-400/40 dark:bg-navy-950">
                    <img
                      src={SITE_CONFIG.portrait}
                      alt={`Portrait professionnel de ${SITE_CONFIG.fullName}`}
                      className="h-full w-full rounded-[13px] object-cover object-top"
                    />
                  </div>
                  <span
                    title="Profil vérifié"
                    className="absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-xl border-2 border-white bg-brand-600 text-white shadow-sm dark:border-navy-900"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {SITE_CONFIG.fullName}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-brand-600 dark:text-brand-400">
                    {SITE_CONFIG.headlineFr}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Bac STE → DUT EnR → Ingénieur GEER
                  </p>
                </div>
              </div>

              {/* Interactive 4 Engineering Pillars with bespoke vector icons */}
              <div className="mt-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                  Axes techniques vérifiés · cliquer pour filtrer
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  {[
                    {
                      title: 'PV & Stockage',
                      detail: 'PVsyst · HOMER Pro',
                      to: '/projects?tool=PVsyst',
                      Icon: PvsystIcon,
                    },
                    {
                      title: 'BT & CFO / CFA',
                      detail: 'AutoCAD · Caneco · DIALux',
                      to: '/projects?tool=AutoCAD',
                      Icon: AutoCadIcon,
                    },
                    {
                      title: 'Smart Grids & HT',
                      detail: 'V2G · Smart Meter · PowerWorld',
                      to: '/projects?tool=PowerWorld',
                      Icon: PowerWorldIcon,
                    },
                    {
                      title: 'Puissance & API',
                      detail: 'Simulink · KiCad · STEP 7',
                      to: '/projects?tool=MATLAB',
                      Icon: SiemensPlcIcon,
                    },
                  ].map(({ title, detail, to, Icon }) => (
                    <Link
                      key={title}
                      to={to}
                      className="group rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500/60 hover:bg-white hover:shadow-sm dark:border-slate-800 dark:bg-navy-950/60 dark:hover:border-brand-400/50 dark:hover:bg-navy-950"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-600/10 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white dark:bg-brand-500/15 dark:text-brand-400">
                          <Icon className="h-4 w-4" />
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                      </div>
                      <p className="mt-2 text-xs font-bold text-slate-900 dark:text-white">
                        {title}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {detail}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Flagship quick links */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link
                  to="/projects/pfa-getb-villa-cfo-cfa"
                  className="group flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-[11px] transition hover:border-brand-500 dark:border-slate-800 dark:bg-navy-950/70"
                >
                  <div className="min-w-0">
                    <span className="block font-mono text-[9px] font-semibold uppercase text-emerald-600 dark:text-emerald-400">
                      PFA GETB · 160 kVA
                    </span>
                    <span className="block truncate font-semibold text-slate-800 dark:text-slate-200">
                      Villa CFO/CFA · 3D
                    </span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-brand-600" />
                </Link>
                <Link
                  to="/projects/microgrid-zenata"
                  className="group flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-[11px] transition hover:border-brand-500 dark:border-slate-800 dark:bg-navy-950/70"
                >
                  <div className="min-w-0">
                    <span className="block font-mono text-[9px] font-semibold uppercase text-brand-600 dark:text-brand-400">
                      Smart Grid · V2G
                    </span>
                    <span className="block truncate font-semibold text-slate-800 dark:text-slate-200">
                      Zénata 1,39 MWc
                    </span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-brand-600" />
                </Link>
              </div>

              {/* Dark precision footer strip */}
              <div className="mt-4 flex items-center justify-between rounded-xl bg-navy-900 px-4 py-3 text-xs text-slate-200 dark:border dark:border-slate-800 dark:bg-navy-950">
                <span className="font-semibold">Stage PFE visé : Fév. 2027</span>
                <span className="font-mono font-semibold text-brand-400">4–6 mois · Maroc / Int.</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
