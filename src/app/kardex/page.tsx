'use client';

import React from 'react';
import { Star } from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import StudentAcademicShell from '@/components/StudentAcademicShell';
import { MetricsCard, PerfilCard } from '@/components/StudentSummaryCards';
import { KARDEX_HISTORY, KardexCourse, STUDENT_PROFILE } from '@/data/seed';

function getCourseTypeColor(courseType: KardexCourse['courseType']) {
  switch (courseType) {
    case 'CURSO ORDINARIO':
      return 'text-[#2563EB]';
    case 'CURSO DE REPETICIÓN':
      return 'text-[#D97706]';
    case 'CURSO ESPECIAL':
      return 'text-[#DC2626]';
  }
}

function getShortPeriod(title: string): string {
  const parts = title.split('/');
  const year = parts[1]?.trim() || '2026';
  if (title.startsWith('AGOSTO')) return `AGO-DIC/${year}`;
  if (title.includes('VERANO')) return `ENE-JUN/${year}`;
  return `ENE-JUN/${year}`;
}

export default function KardexPage() {
  return (
    <MainLayout>
      <StudentAcademicShell active="kardex">
        <div className="space-y-4">
          {/* Desktop 2-Column Header (PerfilCard + MetricsCard side-by-side) */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <PerfilCard />
            <MetricsCard />
          </div>

          {/* Notas / Simbología Card */}
          <section className="rounded-2xl bg-white px-4 py-3 shadow-sm sm:px-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-slate-600">
              <span className="font-extrabold text-[#15224B]">Notas:</span>
              <span className="inline-flex items-center gap-1">
                <span className="text-sm font-extrabold text-[#DC2626]">*</span>
                Asignatura no perteneciente a la retícula.
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                Asignatura de especialidad principal.
              </span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-slate-400 text-slate-400" />
                Asignatura de especialidad adicional.
              </span>
            </div>
          </section>

          {/* Period Cards (Desktop HTML Table + Mobile Stacked Cards) */}
          <div className="space-y-5">
            {KARDEX_HISTORY.map((period) => {
              const shortPeriod = getShortPeriod(period.title);

              return (
                <section
                  key={period.id}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  {/* Period Title in Magenta */}
                  <div className="px-4 py-3 text-center sm:px-5">
                    <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#9333EA] sm:text-base">
                      {period.title}
                    </h3>
                  </div>

                  {/* DESKTOP TABLE (md+) */}
                  <div className="hidden overflow-x-auto md:block">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="bg-[#15224B] text-[11px] font-bold uppercase tracking-wider text-white">
                          <th className="px-5 py-2.5">ASIGNATURA</th>
                          <th className="px-4 py-2.5 text-center">CALIFICACIÓN</th>
                          <th className="px-4 py-2.5 text-center">CRÉDITOS</th>
                          <th className="px-4 py-2.5 text-center">PERIODO</th>
                          <th className="px-5 py-2.5 text-center">TIPO EVALUACIÓN</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/80">
                        {period.courses.map((course, idx) => {
                          const isApproved = course.grade >= 70;
                          return (
                            <tr
                              key={`${period.id}-${course.code}-${idx}`}
                              className="transition hover:bg-slate-50/80"
                            >
                              {/* ASIGNATURA */}
                              <td className="px-5 py-3">
                                <div className="flex items-center gap-1.5">
                                  {course.badge === 'non-curriculum' && (
                                    <span className="text-sm font-extrabold text-[#DC2626]">
                                      *
                                    </span>
                                  )}
                                  {course.badge === 'main-specialty' && (
                                    <Star className="h-3.5 w-3.5 shrink-0 fill-amber-500 text-amber-500" />
                                  )}
                                  {course.badge === 'extra-specialty' && (
                                    <Star className="h-3.5 w-3.5 shrink-0 fill-slate-400 text-slate-400" />
                                  )}
                                  <span className="font-bold text-[#1D4ED8]">
                                    {course.code}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-xs font-semibold uppercase text-slate-800">
                                  {course.name}
                                </p>
                                {course.badge === 'main-specialty' && (
                                  <p className="mt-0.5 text-[10px] font-semibold uppercase text-amber-600">
                                    {STUDENT_PROFILE.specialtyCode} ·{' '}
                                    {STUDENT_PROFILE.specialtyName}
                                  </p>
                                )}
                              </td>

                              {/* CALIFICACIÓN */}
                              <td className="px-4 py-3 text-center">
                                <span
                                  className={`text-sm font-extrabold ${
                                    isApproved
                                      ? 'text-[#15803D]'
                                      : 'text-[#DC2626]'
                                  }`}
                                >
                                  {course.grade}
                                </span>
                              </td>

                              {/* CRÉDITOS */}
                              <td className="px-4 py-3 text-center">
                                <span
                                  className={`text-xs font-bold ${
                                    isApproved
                                      ? 'text-slate-800'
                                      : 'text-[#DC2626]'
                                  }`}
                                >
                                  {isApproved
                                    ? course.credits
                                    : `0 / ${course.credits}`}
                                </span>
                              </td>

                              {/* PERIODO */}
                              <td className="px-4 py-3 text-center font-medium text-slate-700">
                                {course.periodShort ?? shortPeriod}
                              </td>

                              {/* TIPO EVALUACIÓN */}
                              <td className="px-5 py-3 text-center">
                                <p className="text-[11px] font-semibold text-slate-700">
                                  {course.evaluationNote ??
                                    'EVALUACIÓN DE PRIMERA OPORTUNIDAD'}
                                </p>
                                <p
                                  className={`mt-0.5 text-[11px] font-bold ${getCourseTypeColor(
                                    course.courseType
                                  )}`}
                                >
                                  {course.courseType}
                                </p>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                      <tfoot>
                        <tr className="border-t border-slate-200 bg-[#F1F5F9] text-xs font-bold text-[#15224B]">
                          <td colSpan={3} className="px-5 py-2.5">
                            Promedio:{' '}
                            <span className="font-extrabold">
                              {period.average.toFixed(2)}
                            </span>
                          </td>
                          <td colSpan={2} className="px-5 py-2.5 text-right">
                            Créditos:{' '}
                            <span className="font-extrabold">
                              {period.approvedCredits} / {period.attemptedCredits}
                            </span>
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  {/* MOBILE STACKED CARDS (< md) */}
                  <div className="md:hidden">
                    <div className="divide-y divide-slate-100 border-t border-slate-100 px-4">
                      {period.courses.map((course, idx) => {
                        const isApproved = course.grade >= 70;
                        return (
                          <div
                            key={`${period.id}-mob-${course.code}-${idx}`}
                            className="flex items-center justify-between gap-3 py-3"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                                  {course.code}
                                </span>
                                {course.badge === 'non-curriculum' && (
                                  <span className="text-sm font-extrabold text-[#DC2626]">
                                    *
                                  </span>
                                )}
                                {course.badge === 'main-specialty' && (
                                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                                )}
                                {course.badge === 'extra-specialty' && (
                                  <Star className="h-3.5 w-3.5 fill-slate-400 text-slate-400" />
                                )}
                              </div>
                              <p className="mt-1 text-xs font-bold uppercase leading-snug text-[#15224B]">
                                {course.name}
                              </p>
                              <p
                                className={`mt-0.5 text-[11px] font-bold ${getCourseTypeColor(
                                  course.courseType
                                )}`}
                              >
                                {course.courseType}
                              </p>
                            </div>

                            <div className="shrink-0 text-right">
                              <p
                                className={`text-base font-extrabold ${
                                  isApproved
                                    ? 'text-[#15803D]'
                                    : 'text-[#DC2626]'
                                }`}
                              >
                                {course.grade}
                              </p>
                              <p
                                className={`text-[11px] font-bold ${
                                  isApproved
                                    ? 'text-slate-600'
                                    : 'text-[#DC2626]'
                                }`}
                              >
                                {isApproved
                                  ? `${course.credits} cr.`
                                  : `0 / ${course.credits}`}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between bg-[#F1F5F9] px-4 py-2.5 text-xs font-bold text-[#15224B]">
                      <span>
                        Promedio:{' '}
                        <span className="text-[#2563EB]">
                          {period.average.toFixed(2)}
                        </span>
                      </span>
                      <span>
                        Créditos:{' '}
                        <span className="text-[#15803D]">
                          {period.approvedCredits}
                        </span>{' '}
                        / {period.attemptedCredits}
                      </span>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </StudentAcademicShell>
    </MainLayout>
  );
}
