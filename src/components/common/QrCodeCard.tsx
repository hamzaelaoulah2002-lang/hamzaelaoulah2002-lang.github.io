import { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download } from 'lucide-react';

interface QrCodeCardProps {
  title: string;
  subtitle: string;
  value: string;
  fileName: string;
}

export function QrCodeCard({ title, subtitle, value, fileName }: QrCodeCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    const canvas = containerRef.current?.querySelector('canvas');
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${fileName}.png`;
    a.click();
  };

  return (
    <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-card dark:border-slate-800 dark:bg-navy-900">
      <div
        ref={containerRef}
        className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm"
      >
        <QRCodeCanvas
          value={value}
          size={148}
          bgColor="#FFFFFF"
          fgColor="#0B1324"
          level="M"
          includeMargin={false}
        />
      </div>
      <h4 className="mt-3.5 text-sm font-semibold text-slate-900 dark:text-white">{title}</h4>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
      <button
        type="button"
        onClick={handleDownload}
        className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-brand-600 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-brand-400 dark:hover:text-brand-400"
      >
        <Download className="h-3.5 w-3.5" />
        Télécharger PNG
      </button>
    </div>
  );
}
