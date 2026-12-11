import { useState } from 'react';
import { Calendar, Download, ExternalLink, Eye, EyeOff, FileText, Globe } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { SectionHeading } from '../common/SectionHeading';

export function CvSection() {
  const [showPreview, setShowPreview] = useState(true);

  return (
    <section id="cv" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Curriculum Vitae"
          title="Consulter et télécharger mon CV officiel"
          description="Document hébergé directement sur Google Drive afin de garantir que la version consultée ou téléchargée est toujours la plus récente et autorisée."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Action & summary card */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-card lg:col-span-5 sm:p-8 dark:border-slate-800 dark:bg-navy-900">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-600/15 dark:text-brand-400">
                  <FileText className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    CV Ingénieur — Stage PFE 2027
                  </h3>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Format PDF · Google Drive Officiel
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3 rounded-2xl border border-slate-100 bg-slate-50/90 p-4 text-sm dark:border-slate-800 dark:bg-navy-950/60">
                <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-200">
                  <Calendar className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                  <span>
                    <strong>Disponibilité :</strong> Février 2027 (durée 4 à 6 mois)
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-slate-700 dark:text-slate-200">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                  <div className="space-y-1 text-xs">
                    <p className="font-semibold text-slate-900 dark:text-white">Langues :</p>
                    {SITE_CONFIG.languages.map((lang) => (
                      <p key={lang.name} className="text-slate-600 dark:text-slate-400">
                        <strong className="text-slate-800 dark:text-slate-200">{lang.name}</strong> —{' '}
                        {lang.level}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 space-y-3">
              <a
                href={SITE_CONFIG.cv.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
              >
                <Download className="h-4 w-4" />
                Télécharger mon CV (PDF direct)
              </a>

              <a
                href={SITE_CONFIG.cv.viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-100 dark:hover:border-brand-400"
              >
                <ExternalLink className="h-4 w-4" />
                Consulter mon CV (nouvel onglet)
              </a>

              <button
                type="button"
                onClick={() => setShowPreview((v) => !v)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-navy-950 dark:text-slate-300"
              >
                {showPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showPreview ? 'Masquer la prévisualisation intégrée' : 'Afficher la prévisualisation PDF'}
              </button>
            </div>
          </div>

          {/* Embedded Google Drive PDF preview */}
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card lg:col-span-7 dark:border-slate-800 dark:bg-navy-900">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3 dark:border-slate-800 dark:bg-navy-950">
              <span className="font-mono text-xs font-medium text-slate-600 dark:text-slate-300">
                Prévisualisation Google Drive — CV PFE
              </span>
              <a
                href={SITE_CONFIG.cv.viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-brand-600 hover:underline dark:text-brand-400"
              >
                Plein écran
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            {showPreview ? (
              <div className="h-[520px] w-full bg-slate-100 dark:bg-navy-950">
                <iframe
                  src={SITE_CONFIG.cv.previewUrl}
                  title="Prévisualisation du CV de Hamza EL-AOULA"
                  className="h-full w-full border-0"
                  allow="autoplay"
                />
              </div>
            ) : (
              <div className="flex h-[320px] flex-col items-center justify-center gap-3 p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                <FileText className="h-10 w-10 text-slate-300 dark:text-slate-700" />
                <p>La prévisualisation intégrée est masquée.</p>
                <button
                  type="button"
                  onClick={() => setShowPreview(true)}
                  className="rounded-lg bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700"
                >
                  Réafficher l&apos;aperçu PDF
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
