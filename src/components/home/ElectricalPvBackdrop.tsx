/**
 * Subtle, intelligent animated SVG backdrop reflecting Electrical Engineering
 * & Solar PV systems (PV array, MPPT/DC-AC inverter, HTA/BT transformer,
 * 50 Hz AC wave, battery storage & HV pylon).
 * Intentionally low-contrast behind foreground typography while preserving the
 * calm 6.5s / 9s circuit energy flow speed.
 */
export function ElectricalPvBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle architectural blue light diffusion */}
      <div className="absolute -top-32 right-0 h-[560px] w-[560px] rounded-full bg-brand-600/[0.07] blur-3xl dark:bg-brand-500/[0.11]" />
      <div className="absolute -bottom-24 -left-24 h-[420px] w-[420px] rounded-full bg-brand-500/[0.05] blur-3xl dark:bg-brand-600/[0.08]" />

      {/* Intelligent Single-Line Electrical & PV Schematic Layer */}
      <svg
        className="h-full w-full text-brand-700 opacity-[0.27] dark:text-brand-400 dark:opacity-[0.30]"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 760"
        fill="none"
      >
        <defs>
          <linearGradient id="pv-panel-tint" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.03" />
          </linearGradient>
          <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ============================================================
            1. TOP-LEFT SOLAR PV ARRAY & IRRADIANCE RAYS
           ============================================================ */}
        <g transform="translate(54, 48)">
          {/* Soft solar irradiance halo */}
          <circle cx="190" cy="22" r="56" fill="url(#sun-glow)" />
          <circle cx="190" cy="22" r="14" stroke="#F59E0B" strokeOpacity="0.55" strokeWidth="1.4" />
          <g stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round">
            <path d="M190 -2v-10M190 46v10M166 22h-10M214 22h10M173 5l-7-7M207 39l7 7M207 5l7-7M173 39l-7 7" />
          </g>
          {/* Incident irradiance rays toward PV array */}
          <g stroke="#F59E0B" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="4 4">
            <path d="M174 36L132 70" />
            <path d="M186 40L154 78" />
          </g>

          {/* Tilted Photovoltaic Panel Array (2 modules) */}
          <g stroke="currentColor" strokeWidth="1.25">
            <polygon points="18,128 52,66 158,66 124,128" fill="url(#pv-panel-tint)" />
            <path d="M53,66L19,128M88,66L54,128M123,66L89,128" strokeOpacity="0.65" />
            <path d="M40,87h106M29,108h106" strokeOpacity="0.65" />
            {/* Mounting support legs */}
            <path d="M44,128v18M104,128v18M34,146h82" strokeOpacity="0.55" />
          </g>

          <text
            x="22"
            y="164"
            fill="currentColor"
            fillOpacity="0.55"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
            letterSpacing="1.2"
          >
            PV ARRAY · MPPT DC
          </text>
        </g>

        {/* ============================================================
            2. PRIMARY SINGLE-LINE ENERGY BUS (PV -> INVERTER -> TRANSFO -> GRID)
           ============================================================ */}
        {/* Base static blueprint conduit */}
        <path
          d="M178 176 H410 L446 142 H628 M684 142 H836 M908 142 H1065 L1105 182 H1340"
          stroke="currentColor"
          strokeOpacity="0.38"
          strokeWidth="1.4"
        />
        {/* Animated energy flow (exact same calm 6.5s speed) */}
        <path
          d="M178 176 H410 L446 142 H628 M684 142 H836 M908 142 H1065 L1105 182 H1340"
          stroke="currentColor"
          strokeOpacity="0.95"
          strokeWidth="2.1"
          strokeLinecap="round"
          className="animate-circuit-flow"
        />

        {/* IEC DC/AC Inverter Block (= / ~) */}
        <g transform="translate(628, 114)" stroke="currentColor" strokeWidth="1.4">
          <rect width="56" height="56" rx="8" fill="url(#pv-panel-tint)" />
          <line x1="8" y1="48" x2="48" y2="8" strokeOpacity="0.7" />
          {/* DC (=) symbol top-left */}
          <line x1="12" y1="18" x2="24" y2="18" />
          <line x1="12" y1="23" x2="24" y2="23" strokeDasharray="3 2" />
          {/* AC (~) symbol bottom-right */}
          <path d="M31 40c2.2-4 5.2-4 7.4 0s5.2 4 7.4 0" />
          <text
            x="4"
            y="-8"
            fill="currentColor"
            fillOpacity="0.55"
            stroke="none"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
          >
            DC/AC
          </text>
        </g>

        {/* IEC Dual-Winding Transformer (HTA/BT) */}
        <g transform="translate(836, 118)" stroke="currentColor" strokeWidth="1.4">
          <circle cx="24" cy="24" r="21" fill="url(#pv-panel-tint)" />
          <circle cx="48" cy="24" r="21" fill="none" />
          <text
            x="3"
            y="-8"
            fill="currentColor"
            fillOpacity="0.55"
            stroke="none"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
          >
            20kV/400V
          </text>
        </g>

        {/* ============================================================
            3. LOWER MICROGRID / STORAGE / 50 Hz SINE WAVE CONDUIT
           ============================================================ */}
        {/* Static lower busbar */}
        <path
          d="M0 620 H255 L298 576 H520 M592 576 H860 L908 624 H1160"
          stroke="currentColor"
          strokeOpacity="0.32"
          strokeWidth="1.35"
        />
        {/* Animated lower flow (exact same calm 9s speed) */}
        <path
          d="M0 620 H255 L298 576 H520 M592 576 H860 L908 624 H1160"
          stroke="currentColor"
          strokeOpacity="0.88"
          strokeWidth="1.9"
          strokeLinecap="round"
          className="animate-circuit-flow-slow"
        />

        {/* Battery Energy Storage System (BESS) Node */}
        <g transform="translate(520, 550)" stroke="currentColor" strokeWidth="1.35">
          <rect width="72" height="52" rx="8" fill="url(#pv-panel-tint)" />
          {/* IEC battery cell plates */}
          <line x1="26" y1="14" x2="26" y2="38" strokeWidth="1.6" />
          <line x1="34" y1="20" x2="34" y2="32" strokeWidth="2.4" />
          <line x1="42" y1="14" x2="42" y2="38" strokeWidth="1.6" />
          <line x1="50" y1="20" x2="50" y2="32" strokeWidth="2.4" />
          <text
            x="4"
            y="68"
            fill="currentColor"
            fillOpacity="0.55"
            stroke="none"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
          >
            BESS · V2G
          </text>
        </g>

        {/* Smooth 50 Hz AC Sinusoidal Waveform Trace (bottom-right) */}
        <g transform="translate(930, 624)">
          <line x1="0" y1="0" x2="480" y2="0" stroke="currentColor" strokeOpacity="0.2" strokeDasharray="4 4" />
          <path
            d="M0 0 Q30 -42 60 0 T120 0 T180 0 T240 0 T300 0 T360 0 T420 0 T480 0"
            stroke="currentColor"
            strokeOpacity="0.34"
            strokeWidth="1.4"
          />
          <path
            d="M0 0 Q30 -42 60 0 T120 0 T180 0 T240 0 T300 0 T360 0 T420 0 T480 0"
            stroke="currentColor"
            strokeOpacity="0.82"
            strokeWidth="1.9"
            strokeLinecap="round"
            className="animate-circuit-flow-slow"
          />
          <text
            x="338"
            y="-44"
            fill="currentColor"
            fillOpacity="0.55"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            3~ 400V · 50 Hz
          </text>
        </g>

        {/* ============================================================
            4. RIGHT MARGIN HIGH-VOLTAGE TRANSMISSION PYLON
           ============================================================ */}
        <g transform="translate(1285, 165)" stroke="currentColor" strokeWidth="1.35" strokeOpacity="0.62">
          {/* Main tower legs */}
          <path d="M55 0 L24 250 M55 0 L86 250" />
          {/* Cross-arms */}
          <path d="M10 56 H100 M4 112 H106 M22 172 H88 M16 250 H94" />
          {/* Lattice cross-bracing */}
          <path d="M44 56 L69 112 M66 56 L41 112 M38 112 L74 172 M72 112 L36 172 M32 172 L81 248 M78 172 L29 248" strokeOpacity="0.55" />
          {/* Insulator suspension nodes */}
          <circle cx="10" cy="60" r="3" fill="currentColor" />
          <circle cx="100" cy="60" r="3" fill="currentColor" />
          <circle cx="4" cy="116" r="3" fill="currentColor" />
          <circle cx="106" cy="116" r="3" fill="currentColor" />
          {/* Subtle power transmission catenary lines */}
          <path d="M10 60 Q-48 84 -100 64" strokeOpacity="0.35" />
          <path d="M4 116 Q-55 144 -112 122" strokeOpacity="0.35" />
        </g>

        {/* Precision busbar junction nodes */}
        <g fill="currentColor" fillOpacity="0.55">
          <circle cx="410" cy="176" r="3.2" />
          <circle cx="446" cy="142" r="3.2" />
          <circle cx="1065" cy="142" r="3.2" />
          <circle cx="1105" cy="182" r="3.2" />
          <circle cx="298" cy="576" r="3.2" />
          <circle cx="860" cy="576" r="3.2" />
        </g>
      </svg>

      {/* Soft readability veil over the text column so foreground text always dominates cleanly */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/55 via-white/30 to-white/10 dark:from-navy-950/60 dark:via-navy-950/35 dark:to-navy-950/10" />
    </div>
  );
}
