import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { GitHubBrandIcon, LinkedInBrandIcon, WhatsAppBrandIcon } from '../icons/TechIcons';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800/80 dark:bg-navy-900/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900 font-mono text-sm font-bold text-white dark:bg-brand-600">
                HE
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {SITE_CONFIG.fullName}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {SITE_CONFIG.institution}
                </p>
              </div>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Élève Ingénieur en Génie Électrique & Énergies Renouvelables (GEER).
              Disponible pour un stage PFE de 4 à 6 mois à partir de février 2027.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Navigation
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/" className="hover:text-brand-600 dark:hover:text-brand-400">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-brand-600 dark:hover:text-brand-400">
                  Tous les projets
                </Link>
              </li>
              <li>
                <a href="/#skills" className="hover:text-brand-600 dark:hover:text-brand-400">
                  Compétences
                </a>
              </li>
              <li>
                <a href="/#experience" className="hover:text-brand-600 dark:hover:text-brand-400">
                  Expériences
                </a>
              </li>
              <li>
                <a href="/#cv" className="hover:text-brand-600 dark:hover:text-brand-400">
                  Curriculum Vitae
                </a>
              </li>
              <li>
                <a href="/#contact" className="hover:text-brand-600 dark:hover:text-brand-400">
                  Contact & QR
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Contact Direct
            </h3>
            <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="flex items-center gap-2 hover:text-brand-600 dark:hover:text-brand-400"
              >
                <Mail className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                {SITE_CONFIG.contact.email}
              </a>
              <a
                href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                className="flex items-center gap-2 hover:text-brand-600 dark:hover:text-brand-400"
              >
                <Phone className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href={SITE_CONFIG.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200"
                >
                  <LinkedInBrandIcon className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                  LinkedIn
                </a>
                <a
                  href={SITE_CONFIG.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200"
                >
                  <GitHubBrandIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-emerald-600 hover:text-emerald-700 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200"
                >
                  <WhatsAppBrandIcon className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800 dark:text-slate-400">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.fullName} — Portfolio d&apos;Ingénieur GEER.</p>
          <p className="font-mono text-[11px]">
            Contenu technique 100 % vérifié et issu de dossiers réels.
          </p>
        </div>
      </div>
    </footer>
  );
}
