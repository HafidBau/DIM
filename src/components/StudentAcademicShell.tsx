'use client';

import React from 'react';
import Link from 'next/link';

export type AcademicTabKey =
  | 'datos'
  | 'personales'
  | 'carga'
  | 'curso'
  | 'kardex'
  | 'reticula'
  | 'especialidad';

function SolidUserIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="12" cy="7.5" r="4" />
      <path d="M4.5 20c0-3.8 3.3-6.5 7.5-6.5s7.5 2.7 7.5 6.5a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1z" />
    </svg>
  );
}

function SolidPersonalesIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="12" cy="6.5" r="2.3" />
      <path d="M9.5 10.5c0-.8.7-1.5 1.5-1.5h2c.8 0 1.5.7 1.5 1.5V15h-1.2v5.5h-2.6V15H9.5v-4.5z" />
      {/* Sunburst / rays around person */}
      <path
        d="M5.5 6.5l1.8 1.2M18.5 6.5l-1.8 1.2M4.5 11.5h2.2M19.5 11.5h-2.2M6 16l1.6-1.2M18 16l-1.6-1.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SolidBookmarkIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M6.5 3.5A1.5 1.5 0 0 1 8 2h8a1.5 1.5 0 0 1 1.5 1.5v17.7a.8.8 0 0 1-1.26.6L12 18.2l-4.24 3.6a.8.8 0 0 1-1.26-.6V3.5z" />
    </svg>
  );
}

function SolidDocIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M6 2.5A1.5 1.5 0 0 0 4.5 4v16A1.5 1.5 0 0 0 6 21.5h12a1.5 1.5 0 0 0 1.5-1.5V8.5L13.5 2.5H6zm7 1.8L17.7 9H13V4.3zM8 12.5h8v1.5H8v-1.5zm0 3.5h8v1.5H8V16z" />
    </svg>
  );
}

function SolidKardexIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <text x="3.5" y="10" fontSize="8" fontWeight="800" fontFamily="Inter, sans-serif">
        1
      </text>
      <text x="3.5" y="19" fontSize="8" fontWeight="800" fontFamily="Inter, sans-serif">
        2
      </text>
      <rect x="10" y="5.5" width="10.5" height="2.4" rx="1.2" />
      <rect x="10" y="10.8" width="10.5" height="2.4" rx="1.2" />
      <rect x="10" y="16.1" width="10.5" height="2.4" rx="1.2" />
    </svg>
  );
}

function SolidReticulaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <rect x="4" y="3.5" width="4.4" height="4.4" rx="1" />
      <rect x="9.8" y="3.5" width="4.4" height="4.4" rx="1" />
      <rect x="15.6" y="3.5" width="4.4" height="4.4" rx="1" />
      <rect x="4" y="9.8" width="4.4" height="4.4" rx="1" />
      <rect x="9.8" y="9.8" width="4.4" height="4.4" rx="1" />
      <rect x="15.6" y="9.8" width="4.4" height="4.4" rx="1" />
      <rect x="4" y="16.1" width="4.4" height="4.4" rx="1" />
      <rect x="9.8" y="16.1" width="4.4" height="4.4" rx="1" />
      <rect x="15.6" y="16.1" width="4.4" height="4.4" rx="1" />
    </svg>
  );
}

function SolidStarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.5l2.82 5.72 6.31.92-4.57 4.45 1.08 6.29L12 16.9l-5.64 2.98 1.08-6.29L2.87 9.14l6.31-.92L12 2.5z" />
    </svg>
  );
}

const ACADEMIC_SIDEBAR_ITEMS: Array<{
  key: AcademicTabKey;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { key: 'datos', label: 'Datos', href: '/perfil', icon: SolidUserIcon },
  {
    key: 'personales',
    label: 'Personales',
    href: '/perfil?tab=general',
    icon: SolidPersonalesIcon,
  },
  {
    key: 'carga',
    label: 'Carga Académica',
    href: '/carga-academica',
    icon: SolidBookmarkIcon,
  },
  {
    key: 'curso',
    label: 'Curso actual',
    href: '/horario',
    icon: SolidDocIcon,
  },
  {
    key: 'kardex',
    label: 'Kardex',
    href: '/kardex',
    icon: SolidKardexIcon,
  },
  {
    key: 'reticula',
    label: 'Retícula',
    href: '/reticula',
    icon: SolidReticulaIcon,
  },
  {
    key: 'especialidad',
    label: 'Especialidad',
    href: '/especialidad',
    icon: SolidStarIcon,
  },
];

export default function StudentAcademicShell({
  active,
  children,
}: {
  active: AcademicTabKey;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
      {/* Desktop Vertical White Sidebar (matches real SIM ITM) */}
      <aside className="no-print hidden lg:sticky lg:top-20 lg:flex lg:w-[132px] lg:shrink-0 lg:flex-col lg:gap-2 lg:rounded-lg lg:bg-white lg:px-2.5 lg:py-4 lg:shadow-[0_2px_10px_rgba(15,23,42,0.08)]">
        {ACADEMIC_SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.key === active;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1.5 rounded-md px-2 py-3 text-center transition ${
                isActive
                  ? 'bg-[#1D3587] text-white shadow-sm'
                  : 'text-[#1D4ED8] hover:bg-blue-50/70'
              }`}
            >
              <Icon
                className={`h-5 w-5 ${
                  isActive ? 'text-white' : 'text-[#1D3587]'
                }`}
              />
              <span
                className={`text-[13px] leading-tight ${
                  isActive ? 'font-medium text-white' : 'font-normal text-[#1D4ED8]'
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </aside>

      {/* Main Content Area */}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
