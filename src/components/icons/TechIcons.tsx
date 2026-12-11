import { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function AutoCadIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M12 3L4.5 20.5h3.2l1.6-4h5.4l1.6 4h3.2L12 3z" fill="currentColor" fillOpacity="0.14" />
      <path d="M10.4 13.5h3.2L12 9.2l-1.6 4.3z" fill="currentColor" fillOpacity="0.22" />
      <path d="M2.2 12h2.2M19.6 12h2.2M12 1.8v1.4" strokeOpacity="0.65" />
    </svg>
  );
}

export function CanecoIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <rect x="3" y="3.5" width="18" height="17" rx="3.5" fill="currentColor" fillOpacity="0.1" strokeOpacity="0.55" />
      <path d="M12 2.5v5.2" />
      <path d="M12 7.7l4.2 5.8" strokeWidth="2.1" />
      <path d="M12 14.5v7" />
      <circle cx="12" cy="7.5" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="12" cy="14.5" r="1.6" fill="currentColor" stroke="none" />
      <path d="M5.5 9.5h2.8M15.7 17.5h2.8" strokeOpacity="0.7" />
    </svg>
  );
}

export function DialuxIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M8.5 9L4.5 19.5h15L15.5 9" fill="#F59E0B" fillOpacity="0.18" strokeOpacity="0.5" />
      <path d="M7 5h10l-1.5 4h-7L7 5z" fill="currentColor" fillOpacity="0.2" />
      <path d="M12 2.5V5" />
      <path d="M7.8 15.2c1.3 1.1 2.7 1.6 4.2 1.6s2.9-.5 4.2-1.6" stroke="#F59E0B" />
      <path d="M12 10.5v7.5" strokeOpacity="0.85" />
    </svg>
  );
}

export function PvsystIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <circle cx="18.2" cy="5.5" r="2.4" fill="#F59E0B" fillOpacity="0.35" stroke="#F59E0B" />
      <path d="M18.2 1.6v.9M22 5.5h-.9M14.4 5.5h-.9M20.9 2.8l-.7.7" stroke="#F59E0B" strokeWidth="1.5" />
      <path d="M3 19l3.2-9h11.6l-3.2 9H3z" fill="currentColor" fillOpacity="0.16" />
      <path d="M8.5 10l-3.2 9M13.2 10L10 19M4.6 14.5h11.6" strokeOpacity="0.8" />
      <path d="M9 19v2.5M6.2 21.5h5.6" />
    </svg>
  );
}

export function HomerProIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M12 5.5L5.5 17.5h13L12 5.5z" fill="currentColor" fillOpacity="0.1" strokeOpacity="0.55" />
      <circle cx="12" cy="5" r="2.5" fill="currentColor" fillOpacity="0.22" />
      <circle cx="5.5" cy="17.5" r="2.5" fill="currentColor" fillOpacity="0.22" />
      <circle cx="18.5" cy="17.5" r="2.5" fill="currentColor" fillOpacity="0.22" />
      <path d="M12.4 10.2l-1.8 3h2.8l-1.8 3" stroke="#F59E0B" strokeWidth="1.9" />
    </svg>
  );
}

export function MatlabIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M2.5 14.5l4.2-2.2 3.8-6.8 3.7 4.4L19.5 6l2 11.5-5.8-2.3-3.5 3.3-3.2-4-6.5 0z" fill="currentColor" fillOpacity="0.18" />
      <path d="M10.5 5.5l1.7 9.7M14.2 9.9l1.5 5.3" strokeOpacity="0.7" />
      <circle cx="19.5" cy="6" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PowerWorldIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M12 2.5L7 21.5h10L12 2.5z" fill="currentColor" fillOpacity="0.1" stroke="none" />
      <path d="M12 2.5L7 21.5M12 2.5l5 19" />
      <path d="M4.2 7.5h15.6M5.8 12.5h12.4M8.5 17.5h7" />
      <path d="M9.5 7.5l4 5M14.5 7.5l-4 5M8.5 12.5l6 5M15.5 12.5l-6 5" strokeOpacity="0.65" />
      <circle cx="4.2" cy="7.5" r="1.1" fill="#F59E0B" stroke="none" />
      <circle cx="19.8" cy="7.5" r="1.1" fill="#F59E0B" stroke="none" />
    </svg>
  );
}

export function SiemensPlcIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" fill="currentColor" fillOpacity="0.12" />
      <path d="M8.5 4v16M14.5 4v16" strokeOpacity="0.75" />
      <circle cx="5.75" cy="7.8" r="1.1" fill="#10B981" stroke="none" />
      <circle cx="5.75" cy="11.2" r="1" fill="currentColor" stroke="none" />
      <path d="M11 8v8M17.5 8.5v2.2M17.5 13.5v2.2" />
    </svg>
  );
}

export function FluidSimIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <rect x="3" y="6" width="12" height="7" rx="1.5" fill="currentColor" fillOpacity="0.16" />
      <path d="M8 6v7M8 9.5h13M18.5 7.5l2.5 2-2.5 2" />
      <rect x="5" y="16" width="8" height="4" rx="1" fill="currentColor" fillOpacity="0.12" />
      <path d="M7 13v3M11 13v3" />
    </svg>
  );
}

export function KiCadIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3.2" fill="currentColor" fillOpacity="0.14" />
      <path d="M9 7.5h6M7.5 9v5l4 2.5h3.5" />
      <circle cx="7.5" cy="7.5" r="1.6" fill="#F59E0B" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="16.5" cy="16.5" r="1.6" fill="#F59E0B" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="16.5" cy="7.5" r="1.6" fill="#10B981" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function ProteusIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <rect x="3" y="4" width="18" height="14" rx="2.5" fill="currentColor" fillOpacity="0.14" />
      <path d="M5.5 12h2.3l2-4.5 2.6 7 2-3.5h4.1" stroke="#0EA5E9" strokeWidth="2" />
      <path d="M8 21h8M12 18v3" />
    </svg>
  );
}

export function Fusion360Icon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4l8-4.6z" fill="currentColor" fillOpacity="0.12" />
      <path d="M12 12l8-4.6v9.2l-8 4.6V12z" fill="currentColor" fillOpacity="0.16" stroke="none" />
      <path d="M12 12l8-4.6M12 12v9.2M12 12L4 7.4" />
    </svg>
  );
}

export function BlenderIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <circle cx="13.5" cy="13.5" r="5.5" fill="#F59E0B" fillOpacity="0.18" />
      <circle cx="13.5" cy="13.5" r="2.2" fill="currentColor" fillOpacity="0.3" />
      <path d="M10.5 8.8L5.5 5M8.2 12H3.5M9.5 16.5L5 20" />
    </svg>
  );
}

export function Esp32Icon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <rect x="6" y="7" width="12" height="12" rx="2.2" fill="currentColor" fillOpacity="0.16" />
      <path d="M8.8 11.4a4.4 4.4 0 0 1 6.4 0M10.7 14a1.9 1.9 0 0 1 2.6 0" stroke="#0EA5E9" />
      <circle cx="12" cy="15.9" r="0.9" fill="#0EA5E9" stroke="none" />
      <path d="M9 4v3M12 4v3M15 4v3M9 19v2M12 19v2M15 19v2M4 10h2M4 13h2M4 16h2M18 10h2M18 13h2M18 16h2" strokeOpacity="0.75" />
    </svg>
  );
}

export function ArduinoIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M7.5 16a4 4 0 1 1 2.8-6.8L13.7 14.8a4 4 0 1 0 2.8-6.8 4 4 0 0 0-2.8 1.2L10.3 14.8A4 4 0 0 1 7.5 16z" fill="currentColor" fillOpacity="0.12" />
      <path d="M6.2 12h2.4M15.4 12h2.4M16.6 10.8v2.4" />
    </svg>
  );
}

export function VhdlIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M4 8h4M4 16h4M18 12h3" />
      <path d="M8 6h4a6 6 0 0 1 0 12H8V6z" fill="currentColor" fillOpacity="0.16" />
    </svg>
  );
}

export function Ros2Icon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
      <circle cx="6" cy="6" r="2" />
      <circle cx="12" cy="6" r="2" opacity="0.7" />
      <circle cx="18" cy="6" r="2" />
      <circle cx="6" cy="12" r="2" opacity="0.7" />
      <circle cx="12" cy="12" r="2.2" />
      <circle cx="18" cy="12" r="2" opacity="0.7" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="12" cy="18" r="2" opacity="0.7" />
      <circle cx="18" cy="18" r="2" />
    </svg>
  );
}

export function AbbRobotIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M5 20h10M8 20l2-7 5-5 4 2" />
      <circle cx="10" cy="13" r="1.9" fill="currentColor" fillOpacity="0.22" />
      <circle cx="15" cy="8" r="1.9" fill="currentColor" fillOpacity="0.22" />
      <path d="M19 8l2 2-2 2" />
    </svg>
  );
}

export function PythonIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M12 3c-3 0-4.2 1.2-4.2 3.2V9h4.4v1H6.5C4.5 10 3.5 11.4 3.5 13.5S4.5 17 6.5 17H8v-2.2c0-1.6 1.2-2.8 2.8-2.8h4.4c1.4 0 2.5-1.1 2.5-2.5V6.2C17.7 4.2 15.2 3 12 3z" fill="currentColor" fillOpacity="0.16" />
      <path d="M12 21c3 0 4.2-1.2 4.2-3.2V15h-4.4v-1h5.7c2 0 3-1.4 3-3.5S19.5 7 17.5 7H16v2.2c0 1.6-1.2 2.8-2.8 2.8H8.8c-1.4 0-2.5 1.1-2.5 2.5v3.3C6.3 19.8 8.8 21 12 21z" fill="#F59E0B" fillOpacity="0.18" />
      <circle cx="9.8" cy="6.2" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14.2" cy="17.8" r="0.9" fill="#F59E0B" stroke="none" />
    </svg>
  );
}

export function ExcelIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" fill="#10B981" fillOpacity="0.14" />
      <path d="M3 9.5h18M3 14.5h18M9.5 4v16M15.5 4v16" strokeOpacity="0.5" />
      <path d="M5.2 11.2l2.6 5.6M7.8 11.2l-2.6 5.6" stroke="#10B981" strokeWidth="2" />
    </svg>
  );
}

export function LatexIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M18 4H7l6.5 8L7 20h11" />
      <path d="M18 4v2M18 18v2" />
    </svg>
  );
}

export function SmartMeterIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <rect x="4" y="3" width="16" height="18" rx="3" fill="currentColor" fillOpacity="0.12" />
      <rect x="7" y="6" width="10" height="5" rx="1" fill="#0EA5E9" fillOpacity="0.24" />
      <path d="M8 15h8M14 13l2 2-2 2M10 17l-2-2 2-2" />
    </svg>
  );
}

export function BatteryStorageIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <rect x="3" y="6.5" width="16" height="11" rx="2.2" fill="#10B981" fillOpacity="0.16" />
      <path d="M19 10h2v4h-2" />
      <path d="M11.6 9.3L9.4 12h3.2l-2.2 2.7" stroke="#10B981" strokeWidth="2" />
    </svg>
  );
}

export function V2gIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M5 13l1.5-4.5A2 2 0 0 1 8.4 7h7.2a2 2 0 0 1 1.9 1.5L19 13" fill="currentColor" fillOpacity="0.14" />
      <rect x="3" y="13" width="18" height="5" rx="1.5" fill="currentColor" fillOpacity="0.18" />
      <circle cx="7" cy="18" r="1.5" fill="currentColor" />
      <circle cx="17" cy="18" r="1.5" fill="currentColor" />
      <path d="M9 3.5h6M13 2l2 1.5L13 5M11 2L9 3.5 11 5" stroke="#10B981" />
    </svg>
  );
}

export function MotorParkIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <circle cx="12" cy="12" r="7.5" fill="currentColor" fillOpacity="0.12" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" fillOpacity="0.25" />
      <path d="M12 4.5v5.3M18.5 15.8l-4.6-2.7M5.5 15.8l4.6-2.7" />
      <path d="M12 2v2.5M20 17l2 1.2M4 17l-2 1.2" strokeOpacity="0.6" />
    </svg>
  );
}

export function PowerBoltIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      <path d="M13 2L4.5 13.5H11L10 22l9.5-11.5H13L13 2z" fill="currentColor" fillOpacity="0.18" />
    </svg>
  );
}

export function GitHubBrandIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedInBrandIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function WhatsAppBrandIcon({ className = 'h-4 w-4', ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.79 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.12.1-1.81-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.39-.14-.19-1.18-1.57-1.18-2.99 0-1.43.75-2.13 1.01-2.42.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.7.8 1.99.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

/**
 * Resolves any verified software/technology label from projects, skills, or
 * experiences into its matching dual-tone high-precision vector icon.
 */
export function TechToolIcon({
  name,
  className = 'h-3.5 w-3.5',
}: {
  name: string;
  className?: string;
}) {
  const n = name.toLowerCase();

  if (n.includes('autocad')) return <AutoCadIcon className={className} />;
  if (n.includes('caneco') || n.includes('nf c') || n.includes('ute c') || n.includes('cfo')) {
    return <CanecoIcon className={className} />;
  }
  if (n.includes('dialux')) return <DialuxIcon className={className} />;
  if (n.includes('pvsyst') || n.includes('pv') || n.includes('solaire')) {
    return <PvsystIcon className={className} />;
  }
  if (n.includes('homer') || n.includes('micro-réseau') || n.includes('microgrid')) {
    return <HomerProIcon className={className} />;
  }
  if (n.includes('matlab') || n.includes('simulink') || n.includes('simscape') || n.includes('mppt')) {
    return <MatlabIcon className={className} />;
  }
  if (n.includes('powerworld') || n.includes('load flow') || n.includes('réseaux ht') || n.includes('grid')) {
    return <PowerWorldIcon className={className} />;
  }
  if (
    n.includes('step 7') ||
    n.includes('tia portal') ||
    n.includes('s7-') ||
    n.includes('plcsim') ||
    n.includes('ladder') ||
    n.includes('grafcet') ||
    n.includes('scada') ||
    n.includes('api')
  ) {
    return <SiemensPlcIcon className={className} />;
  }
  if (n.includes('fluidsim')) return <FluidSimIcon className={className} />;
  if (n.includes('kicad') || n.includes('pcb')) return <KiCadIcon className={className} />;
  if (n.includes('proteus') || n.includes('oscilloscope') || n.includes('profilab')) {
    return <ProteusIcon className={className} />;
  }
  if (n.includes('fusion 360')) return <Fusion360Icon className={className} />;
  if (n.includes('blender')) return <BlenderIcon className={className} />;
  if (n.includes('esp32') || n.includes('iot')) return <Esp32Icon className={className} />;
  if (n.includes('arduino') || n.includes('atmega') || n.includes('avr') || n.includes('microchip')) {
    return <ArduinoIcon className={className} />;
  }
  if (n.includes('vhdl') || n.includes('eda playground') || n.includes('numérique')) {
    return <VhdlIcon className={className} />;
  }
  if (n.includes('ros 2') || n.includes('rqt') || n.includes('linux')) {
    return <Ros2Icon className={className} />;
  }
  if (n.includes('robotstudio') || n.includes('abb') || n.includes('rapid') || n.includes('robot')) {
    return <AbbRobotIcon className={className} />;
  }
  if (n.includes('python') || n.includes('blockchain')) return <PythonIcon className={className} />;
  if (n.includes('excel') || n.includes('bilan') || n.includes('audit') || n.includes('financ')) {
    return <ExcelIcon className={className} />;
  }
  if (n.includes('latex')) return <LatexIcon className={className} />;
  if (n.includes('smart meter') || n.includes('cei') || n.includes('ieee')) {
    return <SmartMeterIcon className={className} />;
  }
  if (n.includes('batter') || n.includes('stockage') || n.includes('li-ion') || n.includes('lifepo')) {
    return <BatteryStorageIcon className={className} />;
  }
  if (n.includes('v2g') || n.includes('g2v')) return <V2gIcon className={className} />;
  if (n.includes('park') || n.includes('machine') || n.includes('v/f') || n.includes('éolien')) {
    return <MotorParkIcon className={className} />;
  }
  return <PowerBoltIcon className={className} />;
}
