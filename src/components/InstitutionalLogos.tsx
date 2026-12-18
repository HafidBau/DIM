'use client';

import React from 'react';

export function SimGearLogo({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logotipo SIM"
    >
      <g stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="50" cy="50" r="31" />
        <circle cx="50" cy="50" r="24" strokeWidth="2" strokeOpacity="0.55" />
        <path d="M50 8V18" />
        <path d="M50 82V92" />
        <path d="M8 50H18" />
        <path d="M82 50H92" />
        <path d="M20.3 20.3L27.4 27.4" />
        <path d="M72.6 72.6L79.7 79.7" />
        <path d="M79.7 20.3L72.6 27.4" />
        <path d="M27.4 72.6L20.3 79.7" />
      </g>
      <text
        x="50"
        y="56"
        textAnchor="middle"
        fill="currentColor"
        fontSize="20"
        fontWeight="800"
        letterSpacing="1.2"
        fontFamily="Inter, system-ui, sans-serif"
      >
        SIM
      </text>
    </svg>
  );
}

export function InstitutionalBrandOval({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const defaultClasses = compact
    ? 'h-10 md:h-11 w-auto object-contain'
    : 'h-14 md:h-16 w-auto object-contain';

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/logos.png"
      alt="TecNM - Instituto Tecnológico de Morelia"
      className={className ?? defaultClasses}
    />
  );
}

export function PonyIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.5 4.5c-.6-.4-1.4-.3-2 .1l-1.3.8c-.6-.3-1.4-.4-2.2-.4-2.4 0-4.4 1.3-5.6 3.2L5 11.8c-.3.5-.4 1.1-.3 1.7l.6 3.5c.1.6.6 1 1.2 1h1.3c.6 0 1.1-.4 1.2-1l.4-2.5 2.1.5v2c0 .6.4 1 1 1h1.5c.6 0 1-.4 1-1v-4.2l2.1-2.5c.7-.8 1.5-1.2 2.3-1.3.5-.1.9-.5.9-1.1V6.2c0-.7-.4-1.3-1.8-1.7z" />
    </svg>
  );
}

export function ItmWatermark({ className = 'w-64 h-64' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke="#15224B" strokeWidth="6" strokeLinecap="round">
        <circle cx="100" cy="100" r="76" strokeDasharray="14 10" />
        <circle cx="100" cy="100" r="58" strokeWidth="3" />
        <circle cx="100" cy="100" r="42" strokeWidth="2" />
      </g>
      <text
        x="100"
        y="96"
        textAnchor="middle"
        fill="#15224B"
        fontSize="32"
        fontWeight="900"
        letterSpacing="3"
        fontFamily="Inter, system-ui, sans-serif"
      >
        ITM
      </text>
      <text
        x="100"
        y="120"
        textAnchor="middle"
        fill="#15224B"
        fontSize="13"
        fontWeight="700"
        letterSpacing="2"
        fontFamily="Inter, system-ui, sans-serif"
      >
        SIM • TECNM
      </text>
    </svg>
  );
}

export function StudentAvatarSvg({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Avatar de estudiante"
    >
      <rect width="120" height="120" rx="60" fill="#E6EEF8" />
      <circle cx="60" cy="45" r="22" fill="#15224B" />
      <path
        d="M20 112C23 86 38 74 60 74C82 74 97 86 100 112"
        fill="#15224B"
      />
    </svg>
  );
}

export function NavbarGeometricBg() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.55]"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 1200 72"
      aria-hidden="true"
    >
      <g stroke="#CBD5E1" strokeWidth="1" fill="none">
        <line x1="180" y1="72" x2="260" y2="0" />
        <line x1="260" y1="0" x2="360" y2="55" />
        <line x1="360" y1="55" x2="480" y2="10" />
        <line x1="480" y1="10" x2="590" y2="68" />
        <line x1="590" y1="68" x2="720" y2="18" />
        <line x1="720" y1="18" x2="860" y2="62" />
        <line x1="860" y1="62" x2="980" y2="8" />
        <line x1="410" y1="0" x2="520" y2="72" />
        <line x1="650" y1="0" x2="780" y2="72" />
      </g>
      <g fill="#94A3B8" fillOpacity="0.6">
        <circle cx="260" cy="0" r="3" />
        <circle cx="360" cy="55" r="4" />
        <circle cx="480" cy="10" r="5" />
        <circle cx="590" cy="68" r="3.5" />
        <circle cx="720" cy="18" r="6" fill="#64748B" />
        <circle cx="860" cy="62" r="4" />
        <circle cx="980" cy="8" r="3.5" />
      </g>
      <g fill="none" stroke="#CBD5E1" strokeWidth="1.2">
        <circle cx="480" cy="10" r="10" />
        <circle cx="720" cy="18" r="13" />
      </g>
    </svg>
  );
}
