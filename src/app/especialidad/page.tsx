'use client';

import React from 'react';
import { Star, ShieldCheck, CheckCircle2 } from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import StudentAcademicShell from '@/components/StudentAcademicShell';
import { MetricsCard, PerfilCard } from '@/components/StudentSummaryCards';
import { STUDENT_PROFILE } from '@/data/seed';

const SPECIALTY_SUBJECTS = [
  {
    code: 'SID-2301',
    name: 'SEGURIDAD EN INFRAESTRUCTURA Y SERVICIOS',
    credits: 5,
    status: 'Aprobada',
    grade: 100,
    period: 'AGO-DIC/2026',
  },
  {
    code: 'SCD-1025',
    name: 'TALLER DE SISTEMAS OPERATIVOS',
    credits: 4,
    status: 'Aprobada',
    grade: 84,
    period: 'AGO-DIC/2025',
  },
  {
    code: 'SID-2302',
    name: 'CRIPTOGRAFÍA Y SEGURIDAD EN REDES',
    credits: 5,
    status: 'Disponible',
    grade: null,
    period: 'Próximo periodo',
  },
  {
    code: 'SID-2303',
    name: 'AUDITORÍA Y GESTIÓN DE RIESGOS TI',
    credits: 5,
    status: 'Disponible',
    grade: null,
    period: 'Próximo periodo',
  },
];

export default function EspecialidadPage() {
  return (
    <MainLayout>
      <StudentAcademicShell active="especialidad">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <PerfilCard />
            <MetricsCard />
          </div>

          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 pb-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <div>
                <div className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
                    Especialidad Principal — {STUDENT_PROFILE.specialtyCode}
                  </span>
                </div>
                <h2 className="text-base font-extrabold uppercase text-[#15224B]">
                  {STUDENT_PROFILE.specialtyName}
                </h2>
              </div>
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              {SPECIALTY_SUBJECTS.map((sub) => (
                <div
                  key={sub.code}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                >
                  <div>
                    <p className="text-xs font-bold text-[#1D4ED8]">{sub.code}</p>
                    <p className="text-sm font-bold uppercase text-[#15224B]">
                      {sub.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {sub.credits} créditos • {sub.period}
                    </p>
                  </div>
                  <div className="text-right">
                    {sub.grade !== null ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#86EFAC] bg-[#DCFCE7] px-3 py-1 text-xs font-bold text-[#15803D]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Calificación: {sub.grade}
                      </span>
                    ) : (
                      <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                        {sub.status}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </StudentAcademicShell>
    </MainLayout>
  );
}
