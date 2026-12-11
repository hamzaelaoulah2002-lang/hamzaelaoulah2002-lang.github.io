import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Box,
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
import { ElectricalPvBackdrop } from './ElectricalPvBackdrop';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white blueprint-hero dark:border-slate-800/80 dark:bg-navy-950">
      {/* Intelligent Animated Electrical Engineering & PV Schematic Backdrop */}
      <ElectricalPvBackdrop />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Top-Positioned Enlarged Portrait + Identity & CTAs */}
          <motion.div
            initial={{ opacity: 0.96, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Top Header Row: Enlarged Portrait prominently crowning the top of the portfolio */}
            <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:text-left">
              <div className="relative shrink-0">
                {/* Architectural precision corner ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2 -top-2 h-4 w-4 rounded-tl-lg border-l-2 border-t-2 border-brand-600/60 dark:border-brand-400/70"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 -right-2 h-4 w-4 rounded-br-lg border-b-2 border-r-2 border-brand-600/60 dark:border-brand-400/70"
                />

                <div className="h-36 w-36 overflow-hidden rounded-3xl border-2 border-brand-600/35 bg-white p-1 shadow-[0_18px_40px_-14px_rgba(29,78,216,0.32)] ring-4 ring-brand-600/10 sm:h-40 sm:w-40 lg:h-44 lg:w-44 dark:border-brand-400/45 dark:bg-navy-900 dark:ring-brand-400/15">
                  <img
                    src={SITE_CONFIG.portrait}
                    alt={`Portrait professionnel de ${SITE_CONFIG.fullName}`}
                    className="h-full w-full rounded-[20px] object-cover object-top"
                  />
                </div>

                <span className="absolute -bottom-2.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-white bg-navy-900 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white shadow-md dark:border-navy-800 dark:bg-brand-600">
                  <ShieldCheck className="h-3 w-3 text-brand-400 dark:text-white" />
                  GEER · Bac+5
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-200/90 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur-sm dark:border-brand-500/30 dark:bg-navy-900/95 dark:text-brand-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400" />
                  </span>
                  <Calendar className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                  <span>{SITE_CONFIG.availabilityShort}</span>
                </div>

                <h1 className="mt-3.5 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
                  Hamza{' '}
                  <span className="bg-gradient-to-r from-brand-700 via-brand-600 to-sky-600 bg-clip-text text-transparent dark:from-brand-400 dark:via-sky-400 dark:to-blue-300">
                    EL-AOULA
                  </span>
                </h1>

                <p className="mt-2 font-mono text-xs font-semibold tracking-tight text-brand-700 dark:text-brand-400 sm:text-sm">
                  {SITE_CONFIG.headline}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-600 sm:justify-start dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/90 px-2.5 py-1 font-semibold text-slate-800 shadow-sm dark:border-slate-800 dark:bg-navy-900/90 dark:text-slate-200">
                    <Award className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                    {SITE_CONFIG.institution}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                    {SITE_CONFIG.location}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-7 max-w-2xl text-center text-base leading-relaxed text-slate-700 sm:text-left sm:text-lg dark:text-slate-200">
              {SITE_CONFIG.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:justify-start">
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
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/95 px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-600 hover:text-brand-600 hover:shadow-md dark:border-slate-700 dark:bg-navy-800 dark:text-white dark:hover:border-brand-400 dark:hover:text-brand-300"
              >
                <Download className="h-4 w-4" />
                <span>Télécharger mon CV</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100/90 hover:text-brand-600 dark:text-slate-100 dark:hover:bg-navy-800 dark:hover:text-brand-300"
              >
                Me contacter
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-200/80 pt-5 sm:justify-start dark:border-slate-800/80">
              <span className="mr-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Réseaux :
              </span>
              <a
                href={SITE_CONFIG.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-100 dark:hover:border-brand-400 dark:hover:text-brand-300"
              >
                <LinkedInBrandIcon className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                LinkedIn
              </a>
              <a
                href={SITE_CONFIG.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-100 dark:hover:border-brand-400 dark:hover:text-brand-300"
              >
                <GitHubBrandIcon className="h-4 w-4 text-slate-900 dark:text-white" />
                GitHub
              </a>
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-600 hover:text-emerald-700 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-100 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
              >
                <WhatsAppBrandIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                WhatsApp
              </a>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-100 dark:hover:border-brand-400 dark:hover:text-brand-300"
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
            <div className="relative rounded-3xl border border-slate-200/90 bg-white/92 p-6 shadow-[0_24px_60px_-24px_rgba(11,19,36,0.18)] backdrop-blur-md dark:border-slate-800 dark:bg-navy-900/92 dark:shadow-[0_24px_60px_-24px_rgba(29,78,216,0.28)] sm:p-7">
              {/* Top precision bar */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    DOSSIER INGÉNIEUR · GEER
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-lg border border-brand-200/80 bg-brand-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand-700 dark:border-brand-500/30 dark:bg-brand-600/15 dark:text-brand-300">
                  <Sparkles className="h-3 w-3" />
                  8 Projets Phares
                </span>
              </div>

              {/* Interactive 4 Engineering Pillars with upgraded dual-tone vector icons */}
              <div className="mt-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                  Axes techniques vérifiés · cliquer pour filtrer
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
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
                      to: '/projects/pfa-getb-villa-cfo-cfa',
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
                      className="group rounded-2xl border border-slate-200/85 bg-slate-50/85 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500/60 hover:bg-white hover:shadow-md dark:border-slate-800 dark:bg-navy-950/65 dark:hover:border-brand-400/50 dark:hover:bg-navy-950"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-brand-200/70 bg-white text-brand-600 shadow-sm transition-all duration-200 group-hover:scale-105 group-hover:border-brand-600 group-hover:bg-brand-600 group-hover:text-white dark:border-brand-500/30 dark:bg-navy-900 dark:text-brand-400">
                          <Icon className="h-5 w-5" />
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                      </div>
                      <p className="mt-2.5 text-xs font-bold text-slate-900 dark:text-white">
                        {title}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {detail}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Flagship quick links (including Interactive 3D ESP32) */}
              <div className="mt-4 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/projects/pfa-getb-villa-cfo-cfa"
                    className="group flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 text-[11px] transition hover:border-brand-500 dark:border-slate-800 dark:bg-navy-950/70"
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
                    className="group flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 text-[11px] transition hover:border-brand-500 dark:border-slate-800 dark:bg-navy-950/70"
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

                <Link
                  to="/projects/station-meteo-esp32"
                  className="group flex items-center justify-between rounded-xl border border-brand-200/80 bg-brand-50/60 px-3.5 py-2.5 text-xs transition hover:border-brand-600 hover:bg-brand-50 dark:border-brand-500/30 dark:bg-brand-600/10 dark:hover:border-brand-400"
                >
                  <span className="inline-flex items-center gap-2 font-semibold text-brand-800 dark:text-brand-300">
                    <Box className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                    Station Météo ESP32 — Explorer le boîtier en 3D (360°)
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-brand-600 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-brand-400" />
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
