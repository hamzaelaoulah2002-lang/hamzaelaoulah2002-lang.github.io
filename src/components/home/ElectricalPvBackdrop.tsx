/**
 * Real photographic high-voltage electrical grid & PV landscape backdrop
 * (steel transmission pylons, glass insulators, overhead power lines & solar
 * fields) softened behind foreground typography so text remains ultra-legible,
 * layered with calm 6.5s / 9s dynamic electrical flow pulses.
 */
export function ElectricalPvBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Real high-voltage pylons, overhead cables & solar PV field photo */}
      <img
        src="/images/hero-grid-bg.jpg"
        alt=""
        loading="eager"
        decoding="async"
        className="h-full w-full object-cover object-right opacity-[0.34] saturate-[0.82] contrast-[1.04] dark:opacity-[0.30] dark:brightness-[0.72] dark:saturate-[0.75]"
      />

      {/* Calibrated readability gradient: text side stays crisp, pylons/cables shine softly on the right */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/88 via-white/62 to-white/22 dark:from-navy-950/90 dark:via-navy-950/68 dark:to-navy-950/32" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-white/65 dark:from-navy-950/45 dark:via-transparent dark:to-navy-950/75" />

      {/* Preserved dynamic electrical energy flow traces at the exact same calm speed (6.5s & 9s) */}
      <svg
        className="absolute inset-0 h-full w-full text-brand-600/45 dark:text-brand-400/50"
        preserveAspectRatio="none"
        viewBox="0 0 1440 720"
        fill="none"
      >
        <path
          d="M0 165 H365 L410 210 H805 L850 165 H1440"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1.25"
        />
        <path
          d="M0 165 H365 L410 210 H805 L850 165 H1440"
          stroke="currentColor"
          strokeOpacity="0.88"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-circuit-flow"
        />
        <path
          d="M0 565 H285 L335 515 H965 L1015 565 H1440"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1.25"
        />
        <path
          d="M0 565 H285 L335 515 H965 L1015 565 H1440"
          stroke="currentColor"
          strokeOpacity="0.78"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="animate-circuit-flow-slow"
        />
        <circle cx="365" cy="165" r="3" fill="currentColor" fillOpacity="0.45" />
        <circle cx="850" cy="165" r="3" fill="currentColor" fillOpacity="0.45" />
        <circle cx="335" cy="515" r="3" fill="currentColor" fillOpacity="0.4" />
        <circle cx="965" cy="515" r="3" fill="currentColor" fillOpacity="0.4" />
      </svg>
    </div>
  );
}
