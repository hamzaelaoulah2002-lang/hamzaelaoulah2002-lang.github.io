import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectImage } from '../../types/portfolio';

interface LightboxModalProps {
  images: ProjectImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + images.length) % images.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, images.length, onChangeIndex, onClose]);

  if (activeIndex === null || !images[activeIndex]) return null;
  const current = images[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Galerie d'images en plein écran"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/92 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="mb-3 flex w-full max-w-6xl items-center justify-between text-slate-300">
        <span className="font-mono text-xs">
          {activeIndex + 1} / {images.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la galerie"
          className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div
        className="relative flex max-h-[78vh] w-full max-w-6xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
            aria-label="Image précédente"
            className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900/80 text-white transition hover:bg-brand-600 sm:left-4"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}

        <img
          src={current.src}
          alt={current.caption}
          className="max-h-[76vh] max-w-full rounded-xl bg-white object-contain shadow-2xl"
        />

        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
            aria-label="Image suivante"
            className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900/80 text-white transition hover:bg-brand-600 sm:right-4"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}
      </div>

      <p
        className="mt-4 max-w-3xl text-center text-sm text-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {current.caption}
      </p>
    </div>
  );
}
