import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Cpu,
  FileText,
  FolderKanban,
  GraduationCap,
  Home,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { GitHubBrandIcon } from '../icons/TechIcons';

interface NavbarProps {
  onOpenSearch: () => void;
}

const NAV_ITEMS = [
  { label: 'Accueil', to: '/', icon: Home },
  { label: 'À propos', to: '/#about', icon: GraduationCap },
  { label: 'Compétences', to: '/#skills', icon: Cpu },
  { label: 'Projets', to: '/projects', icon: FolderKanban },
  { label: 'Expériences', to: '/#experience', icon: Briefcase },
  { label: 'CV', to: '/#cv', icon: FileText },
  { label: 'Contact', to: '/#contact', icon: Mail },
];

export function Navbar({ onOpenSearch }: NavbarProps) {
  const [dark, setDark] = useState<boolean>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onOpenSearch]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('portfolio-theme', next ? 'dark' : 'light');
    } catch {
      // ignore storage restrictions
    }
  };

  const handleNavClick = (to: string) => {
    setMobileOpen(false);
    if (to.startsWith('/#')) {
      const hash = to.slice(2);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    if (to === '/' && location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigate(to);
  };

  const isActive = (to: string) => {
    if (to === '/projects') return location.pathname.startsWith('/projects');
    if (to === '/') return location.pathname === '/' && !location.hash;
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-md dark:border-slate-800/80 dark:bg-navy-950/90'
          : 'border-b border-transparent bg-white/70 backdrop-blur-sm dark:bg-navy-950/70'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900 font-mono text-sm font-bold tracking-tight text-white ring-1 ring-brand-600/30 transition group-hover:bg-brand-600 dark:bg-brand-600 dark:group-hover:bg-brand-500">
            HE
          </span>
          <div className="hidden sm:block">
            <span className="block text-sm font-bold tracking-tight text-slate-900 dark:text-white">
              {SITE_CONFIG.fullName}
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
              GEER · ENSET Mohammedia
            </span>
          </div>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.to}
                type="button"
                onClick={() => handleNavClick(item.to)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold transition xl:px-3 xl:text-sm ${
                  isActive(item.to)
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-600/15 dark:text-brand-400'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-navy-800 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 opacity-75" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE_CONFIG.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Profil GitHub de Hamza EL-AOULA"
            title="GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-brand-600 hover:text-brand-600 sm:flex dark:border-slate-800 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-400"
          >
            <GitHubBrandIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Rechercher un projet"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-300 dark:hover:border-brand-400 dark:hover:text-brand-400"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Rechercher</span>
            <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-400 xl:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? 'Activer le mode clair' : 'Activer le mode sombre'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-800 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-400"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu mobile"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-slate-800 dark:bg-navy-900 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden dark:border-slate-800 dark:bg-navy-950">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleNavClick(item.to)}
                  className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-navy-800"
                >
                  <Icon className="h-4 w-4 text-brand-600 dark:text-brand-400" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
