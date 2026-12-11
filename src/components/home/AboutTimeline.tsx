import { useState } from 'react';
import { Award, CheckCircle2, ExternalLink, FileText, GraduationCap, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { CERTIFICATIONS, EDUCATION_TIMELINE, INTEREST_DOMAINS } from '../../data/profile';
import { SectionHeading } from '../common/SectionHeading';
import { PdfViewerModal } from '../common/PdfViewerModal';
import { TechToolIcon } from '../icons/TechIcons';

export function AboutTimeline() {
  const [selectedEduId, setSelectedEduId] = useState<string>(EDUCATION_TIMELINE[1].id);
  const [activeCertPdf, setActiveCertPdf] = useState<{ title: string; url: string } | null>(null);

  const selectedEdu =
    EDUCATION_TIMELINE.find((e) => e.id === selectedEduId) ?? EDUCATION_TIMELINE[0];

  return (
    <section
      id="about"
      className="border-y border-slate-200/80 bg-slate-50/70 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-navy-900/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="À Propos & Formation"
          title="Parcours académique & domaines d'intérêt"
          description={SITE_CONFIG.aboutBio}
        />

        {/* Interactive Education Timeline */}
        <div id="education" className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            {EDUCATION_TIMELINE.map((edu, idx) => {
              const isSelected = edu.id === selectedEdu.id;
              return (
                <button
                  key={edu.id}
                  type="button"
                  onClick={() => setSelectedEduId(edu.id)}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-brand-600 bg-white shadow-card dark:border-brand-400 dark:bg-navy-900'
                      : 'border-slate-200/90 bg-white/70 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-navy-900/50 dark:hover:border-slate-700'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                      isSelected
                        ? 'bg-brand-600 text-white'
                        : 'bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-300'
                    }`}
                  >
                    0{EDUCATION_TIMELINE.length - idx}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-brand-600 dark:text-brand-400">
                        {edu.period}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          edu.status === 'En cours'
                            ? 'bg-brand-50 text-brand-700 dark:bg-brand-600/20 dark:text-brand-400'
                            : edu.status === 'Objectif'
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                              : 'bg-slate-100 text-slate-600 dark:bg-navy-800 dark:text-slate-300'
                        }`}
                      >
                        {edu.status}
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      {edu.institution} · {edu.location}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8 dark:border-slate-800 dark:bg-navy-900">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-brand-600 dark:text-brand-400">
                  <GraduationCap className="h-4 w-4" />
                  <span>{selectedEdu.period}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                  {selectedEdu.location}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                {selectedEdu.degree}
              </h3>
              <p className="mt-1 text-sm font-semibold text-brand-600 dark:text-brand-400">
                {selectedEdu.field}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {selectedEdu.institution}
                {selectedEdu.university ? ` — ${selectedEdu.university}` : ''}
              </p>

              <ul className="mt-6 space-y-3">
                {selectedEdu.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Domaines d&apos;intérêt & spécialisation
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {INTEREST_DOMAINS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition hover:border-brand-500/50 hover:bg-white dark:border-slate-800 dark:bg-navy-950/60 dark:hover:bg-navy-950"
                    >
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-600/10 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                          <TechToolIcon name={item.title} className="h-3.5 w-3.5" />
                        </span>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Official Verified Certifications */}
        <div id="certifications" className="mt-14 scroll-mt-24">
          <div className="mb-6 flex items-center gap-2">
            <Award className="h-5 w-5 text-brand-600 dark:text-brand-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Certifications officielles vérifiées ({CERTIFICATIONS.length})
            </h3>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-500/60 hover:shadow-card dark:border-slate-800 dark:bg-navy-900"
              >
                <div className="h-36 overflow-hidden border-b border-slate-100 bg-slate-100 dark:border-slate-800 dark:bg-navy-800">
                  <img
                    src={cert.previewImage}
                    alt={cert.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-400">
                    {cert.date}
                  </span>
                  <h4 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {cert.title}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {cert.issuer}
                  </p>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {cert.details}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setActiveCertPdf({ title: cert.title, url: cert.pdfPath })}
                      className="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-2.5 py-1.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-100 dark:bg-brand-600/20 dark:text-brand-400 dark:hover:bg-brand-600/30"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Certificat PDF
                    </button>
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300"
                      >
                        <ExternalLink className="h-3 w-3" />
                        Vérifier
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <PdfViewerModal
        isOpen={Boolean(activeCertPdf)}
        title={activeCertPdf?.title ?? ''}
        url={activeCertPdf?.url ?? ''}
        onClose={() => setActiveCertPdf(null)}
      />
    </section>
  );
}
