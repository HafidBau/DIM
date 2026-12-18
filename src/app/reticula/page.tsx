'use client';

import React from 'react';
import { LayoutGrid, CheckCircle2, Clock, Circle } from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import StudentAcademicShell from '@/components/StudentAcademicShell';
import { MetricsCard, PerfilCard } from '@/components/StudentSummaryCards';
import { STUDENT_PROFILE } from '@/data/seed';

const RETICULA_SEMESTERS = [
  {
    sem: 'Semestre 1',
    courses: [
      { code: 'ACF-0901', name: 'Cálculo Diferencial', status: 'approved', grade: 78 },
      { code: 'AED-1285', name: 'Fundamentos de Programación', status: 'approved', grade: 89 },
      { code: 'ACA-0907', name: 'Taller de Ética', status: 'approved', grade: 90 },
      { code: 'AEF-1041', name: 'Matemáticas Discretas', status: 'approved', grade: 85 },
    ],
  },
  {
    sem: 'Semestre 2',
    courses: [
      { code: 'ACF-0902', name: 'Cálculo Integral', status: 'approved', grade: 75 },
      { code: 'SCD-1020', name: 'Programación Orientada a Objetos', status: 'approved', grade: 86 },
      { code: 'ACC-0906', name: 'Fundamentos de Investigación', status: 'approved', grade: 94 },
      { code: 'SCH-1024', name: 'Taller de Administración', status: 'approved', grade: 87 },
    ],
  },
  {
    sem: 'Semestre 3 - 5',
    courses: [
      { code: 'ACF-0903', name: 'Álgebra Lineal', status: 'approved', grade: 82 },
      { code: 'AED-1026', name: 'Estructura de Datos', status: 'approved', grade: 77 },
      { code: 'AEF-1031', name: 'Fundamentos de Bases de Datos', status: 'approved', grade: 83 },
      { code: 'AEC-1061', name: 'Sistemas Operativos', status: 'approved', grade: 74 },
    ],
  },
  {
    sem: 'Semestre 6 - 8',
    courses: [
      { code: 'SCD-1015', name: 'Lenguajes y Autómatas I', status: 'approved', grade: 76 },
      { code: 'SCD-1021', name: 'Redes de Computadoras', status: 'approved', grade: 84 },
      { code: 'SCD-1011', name: 'Ingeniería de Software', status: 'approved', grade: 81 },
      { code: 'AEB-1055', name: 'Programación Web', status: 'approved', grade: 88 },
    ],
  },
  {
    sem: 'Periodo Actual (2026)',
    courses: [
      { code: 'SCD-1004', name: 'Conmutación y Enrutamiento', status: 'current', grade: 72 },
      { code: 'SID-2301', name: 'Seguridad en Infraestructura', status: 'current', grade: 100 },
      { code: 'ACA-0910', name: 'Taller de Investigación II', status: 'current', grade: 100 },
      { code: 'SCD-1016', name: 'Lenguajes y Autómatas II', status: 'current', grade: 78 },
      { code: 'SCG-1009', name: 'Gestión de Proyectos de Software', status: 'current', grade: 85 },
      { code: 'SCC-1019', name: 'Programación Lógica y Funcional', status: 'current', grade: 80 },
    ],
  },
  {
    sem: 'Por Cursar / Egreso',
    courses: [
      { code: 'SCC-1012', name: 'Inteligencia Artificial', status: 'pending', grade: null },
      { code: 'RES-2027', name: 'Residencia Profesional', status: 'pending', grade: null },
      { code: 'SS-2026', name: 'Servicio Social (En proceso)', status: 'current', grade: null },
    ],
  },
];

export default function ReticulaPage() {
  return (
    <MainLayout>
      <StudentAcademicShell active="reticula">
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <PerfilCard />
            <MetricsCard />
          </div>

          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <LayoutGrid className="h-5 w-5 text-[#059669]" />
                <div>
                  <h2 className="text-base font-extrabold text-[#15224B]">
                    Retícula — {STUDENT_PROFILE.programCode}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {STUDENT_PROFILE.programName} (Plan {STUDENT_PROFILE.planYear})
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1 text-[#15803D]">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Aprobada
                </span>
                <span className="inline-flex items-center gap-1 text-[#2563EB]">
                  <Clock className="h-3.5 w-3.5" /> En curso
                </span>
                <span className="inline-flex items-center gap-1 text-slate-400">
                  <Circle className="h-3.5 w-3.5" /> Pendiente
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {RETICULA_SEMESTERS.map((col) => (
                <div
                  key={col.sem}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
                >
                  <h3 className="mb-2.5 rounded-lg bg-[#15224B] py-1.5 text-center text-xs font-bold uppercase tracking-wide text-white">
                    {col.sem}
                  </h3>
                  <div className="space-y-2">
                    {col.courses.map((c) => {
                      const style =
                        c.status === 'approved'
                          ? 'border-emerald-300 bg-emerald-50/90 text-emerald-950'
                          : c.status === 'current'
                            ? 'border-blue-300 bg-blue-50/90 text-blue-950'
                            : 'border-slate-200 bg-white text-slate-600';
                      return (
                        <div
                          key={c.code}
                          className={`rounded-lg border p-2.5 text-xs shadow-2xs ${style}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold">{c.code}</span>
                            {c.grade !== null && (
                              <span className="rounded bg-white/80 px-1.5 py-0.5 text-[11px] font-extrabold text-[#15803D]">
                                {c.grade}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-semibold leading-snug">{c.name}</p>
                        </div>
                      );
                    })}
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
