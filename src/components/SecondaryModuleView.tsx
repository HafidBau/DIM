'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Info } from 'lucide-react';
import MainLayout from '@/components/MainLayout';

interface SecondaryModuleViewProps {
  title: string;
  subtitle?: string;
  badge?: string;
  description: string;
  emptyTitle: string;
  emptySubtitle: string;
  icon: React.ReactNode;
}

export default function SecondaryModuleView({
  title,
  subtitle = 'AGOSTO - DICIEMBRE / 2026',
  badge = 'Módulo informativo',
  description,
  emptyTitle,
  emptySubtitle,
  icon,
}: SecondaryModuleViewProps) {
  return (
    <MainLayout>
      <div className="space-y-4">
        <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
          <div className="text-center">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-0.5 text-[11px] font-bold text-[#2563EB]">
              {badge}
            </span>
            <h1 className="mt-2 text-lg font-extrabold text-[#15224B]">{title}</h1>
            <p className="text-xs font-semibold text-[#7E22CE]">{subtitle}</p>
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-xl border-l-4 border-[#2563EB] bg-blue-50/70 p-3.5 text-xs leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
            <p>{description}</p>
          </div>

          <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-12 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#15224B] shadow-sm">
              {icon}
            </div>
            <p className="mt-3 text-sm font-bold text-[#15224B]">{emptyTitle}</p>
            <p className="mt-1 max-w-sm text-xs text-slate-500">{emptySubtitle}</p>

            <Link
              href="/inicio"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#15224B] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#1E3168]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Volver al Inicio</span>
            </Link>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
