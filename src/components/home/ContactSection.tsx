import { FormEvent, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { buildContactVCard } from '../../utils/vcard';
import { SectionHeading } from '../common/SectionHeading';
import { QrCodeCard } from '../common/QrCodeCard';
import { GitHubBrandIcon, LinkedInBrandIcon, WhatsAppBrandIcon } from '../icons/TechIcons';

interface FormData {
  name: string;
  company: string;
  email: string;
  subject: string;
  message: string;
  website: string; // anti-spam honeypot
}

const INITIAL_FORM: FormData = {
  name: '',
  company: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBody, setCopiedBody] = useState(false);

  const portfolioUrl = useMemo(() => {
    if (typeof window !== 'undefined' && !window.location.hostname.includes('localhost') && !window.location.hostname.includes('127.0.0.1')) {
      return window.location.origin;
    }
    return SITE_CONFIG.productionUrl;
  }, []);

  const vCardValue = useMemo(() => buildContactVCard(portfolioUrl), [portfolioUrl]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormData, string>> = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Veuillez renseigner votre nom (2 caractères min.).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Veuillez saisir une adresse email valide.';
    }
    if (form.subject.trim().length < 3) nextErrors.subject = 'Veuillez préciser un objet.';
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Votre message doit contenir au moins 10 caractères.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildEmailBody = () => {
    return [
      `Bonjour Hamza,`,
      ``,
      form.message.trim(),
      ``,
      `---`,
      `Expéditeur : ${form.name.trim()}`,
      form.company.trim() ? `Entreprise / Organisation : ${form.company.trim()}` : null,
      `Email de réponse : ${form.email.trim()}`,
    ]
      .filter((line) => line !== null)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (form.website.trim()) {
      // Honeypot triggered — silently ignore automated bot submission
      return;
    }
    if (!validate()) return;

    const subject = `[Portfolio] ${form.subject.trim()}${
      form.company.trim() ? ` — ${form.company.trim()}` : ''
    }`;
    const body = buildEmailBody();
    const mailtoUrl = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setStatusMessage(
      `Votre client de messagerie vient d'être ouvert avec le message pré-rempli à destination de ${SITE_CONFIG.contact.email}. Si aucune fenêtre ne s'est ouverte, utilisez le bouton « Copier le message » ou contactez-moi directement sur WhatsApp / LinkedIn.`
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // ignore clipboard fallback
    }
  };

  const handleCopyPreparedMessage = async () => {
    if (!validate()) return;
    const text = `À : ${SITE_CONFIG.contact.email}\nObjet : ${form.subject.trim()}\n\n${buildEmailBody()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBody(true);
      setTimeout(() => setCopiedBody(false), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-slate-50/80 py-16 sm:py-24 dark:border-slate-800/80 dark:bg-navy-900/30"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Contact & Échange Professionnel"
          title="Discutons d'un stage PFE (Février 2027) ou d'un projet technique"
          description="Disponible pour échanger avec les recruteurs, ingénieurs d'études et responsables techniques au Maroc et à l'international."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left column: Direct Channels + QR Codes */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-navy-900">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Coordonnées directes
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Réponse rapide par email, LinkedIn ou WhatsApp.
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-3 dark:border-slate-800 dark:bg-navy-950/60">
                  <div className="flex min-w-0 items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="truncate text-sm font-medium text-slate-800 hover:text-brand-600 dark:text-slate-200"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copier l'adresse email"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-300"
                  >
                    {copiedEmail ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedEmail ? 'Copié' : 'Copier'}</span>
                  </button>
                </div>

                <a
                  href={`tel:${SITE_CONFIG.contact.phoneRaw}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-sm font-medium text-slate-800 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-800 dark:bg-navy-950/60 dark:text-slate-200"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-700"
                >
                  <Mail className="h-4 w-4" />
                  Envoyer un email
                </a>
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                >
                  <WhatsAppBrandIcon className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={SITE_CONFIG.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-100"
                >
                  <LinkedInBrandIcon className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                  LinkedIn
                </a>
                <a
                  href={SITE_CONFIG.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-100"
                >
                  <GitHubBrandIcon className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </div>

            {/* Dual QR Codes */}
            <div className="grid gap-4 sm:grid-cols-2">
              <QrCodeCard
                title="QR Code Portfolio"
                subtitle="Accès direct au site web sur mobile"
                value={portfolioUrl}
                fileName="QR-Portfolio-Hamza-EL-AOULA"
              />
              <QrCodeCard
                title="QR Code Contact (vCard)"
                subtitle="Enregistrer mes coordonnées en 1 scan"
                value={vCardValue}
                fileName="QR-vCard-Hamza-EL-AOULA"
              />
            </div>
          </div>

          {/* Right column: Validated Contact Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card lg:col-span-7 sm:p-8 dark:border-slate-800 dark:bg-navy-900">
            <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Formulaire de prise de contact
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Ce site étant une application statique sans serveur tiers collectant vos données, la validation prépare et ouvre un email structuré directement dans votre messagerie (ou le copie en un clic).
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {/* Anti-spam honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Site web</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Nom complet *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ex. Karim Benali"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Entreprise / Bureau d&apos;études
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Ex. Bureau d'études, Industriel..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Adresse email professionnelle *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="prenom.nom@entreprise.com"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Objet *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Ex. Proposition Stage PFE Février 2027"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Précisez le sujet du stage PFE, le domaine technique ou les créneaux d'entretien souhaités..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20 dark:border-slate-700 dark:bg-navy-950 dark:text-white"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
                >
                  <Send className="h-4 w-4" />
                  Ouvrir et envoyer par email
                </button>

                <button
                  type="button"
                  onClick={handleCopyPreparedMessage}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-semibold text-slate-700 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200"
                >
                  {copiedBody ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                  {copiedBody ? 'Message copié !' : 'Copier le message prêt à envoyer'}
                </button>
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs leading-relaxed text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300"
                >
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
