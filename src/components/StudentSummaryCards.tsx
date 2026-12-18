'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { STUDENT_PROFILE } from '@/data/seed';
import { StudentAvatarSvg } from '@/components/InstitutionalLogos';

export function PerfilCard() {
  const fullName = `${STUDENT_PROFILE.lastNamePaternal} ${STUDENT_PROFILE.lastNameMaternal} ${STUDENT_PROFILE.firstName}`;

  return (
    <section className="relative mt-10 rounded-2xl bg-white px-5 pb-5 pt-14 text-center shadow-sm lg:mt-0 lg:flex lg:items-center lg:gap-6 lg:p-6 lg:text-left">
      {/* Mobile Overlapping Avatar */}
      <div className="absolute -top-11 left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 lg:shrink-0">
        <div className="relative h-[88px] w-[88px] lg:h-[108px] lg:w-[108px]">
          <div className="h-full w-full overflow-hidden rounded-full border-4 border-white bg-[#E6EEF8] shadow-md lg:border-2 lg:border-blue-100 lg:shadow-none">
            <StudentAvatarSvg className="h-full w-full" />
          </div>
          {/* Gender Badge */}
          <span
            title="Masculino"
            className="absolute bottom-0.5 right-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#15224B] text-xs font-bold text-white shadow lg:bottom-1 lg:left-1 lg:right-auto"
          >
            ♂
          </span>
        </div>
      </div>

      {/* Info Block */}
      <div className="min-w-0 flex-1">
        <h1 className="text-base font-extrabold uppercase tracking-wide text-[#15224B] sm:text-lg">
          {fullName}
        </h1>
        <p className="mt-0.5 text-sm font-bold text-[#2563EB] lg:border-b lg:border-slate-100 lg:pb-1.5">
          {STUDENT_PROFILE.controlNumber}
        </p>

        <p className="mt-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 lg:border-b lg:border-slate-100 lg:pb-1.5">
          SEMESTRE: <span className="text-[#15224B]">{STUDENT_PROFILE.semester}</span>
        </p>

        <div className="mt-2 lg:border-b lg:border-slate-100 lg:pb-1.5">
          <p className="text-xs font-bold uppercase leading-snug text-slate-800 sm:text-sm">
            {STUDENT_PROFILE.programName} / {STUDENT_PROFILE.planYear}
          </p>
          <p className="mt-0.5 text-xs font-semibold italic text-slate-500">
            {STUDENT_PROFILE.programCode}
          </p>
        </div>

        <div className="mt-2.5 flex justify-center lg:justify-start lg:border-b lg:border-slate-100 lg:pb-2">
          <span className="inline-flex items-center rounded-full border border-[#86EFAC] bg-[#DCFCE7] px-3.5 py-0.5 text-xs font-semibold text-[#15803D]">
            {STUDENT_PROFILE.status}
          </span>
        </div>

        <div className="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-amber-50/70 px-3 py-1.5 text-xs font-semibold text-slate-700 lg:justify-start lg:bg-transparent lg:px-0 lg:py-0">
          <Star className="h-4 w-4 shrink-0 fill-amber-400 text-amber-500" />
          <span className="italic uppercase">
            {STUDENT_PROFILE.specialtyCode}{' '}
            <strong className="font-bold text-slate-800">
              {STUDENT_PROFILE.specialtyName}
            </strong>
          </span>
        </div>
      </div>
    </section>
  );
}

export function MetricsCard() {
  const progressPct = (
    (STUDENT_PROFILE.approvedCredits / STUDENT_PROFILE.totalProgramCredits) *
    100
  ).toFixed(1);

  return (
    <section className="relative flex flex-col justify-center overflow-hidden rounded-2xl bg-white p-5 shadow-sm lg:p-6">
      {/* Subtle decorative pastel rings matching desktop SIM */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-[14px] border-sky-200/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full border-[12px] border-orange-200/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 -top-8 h-32 w-32 rounded-full bg-blue-200/40 blur-2xl"
      />

      <div className="relative z-10 space-y-4">
        {/* Top row: 2 columns */}
        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="rounded-xl bg-white/70 p-2 backdrop-blur-[1px]">
            <p className="text-xs font-medium text-slate-700 sm:text-sm">
              Promedio certificado
            </p>
            <p className="mt-1 text-xl font-extrabold text-[#15224B] sm:text-2xl">
              {STUDENT_PROFILE.certifiedAverage.toFixed(2)}
            </p>
          </div>
          <div className="rounded-xl bg-white/70 p-2 backdrop-blur-[1px]">
            <p className="text-xs font-medium text-slate-700 sm:text-sm">
              Promedio aritmético
            </p>
            <p className="mt-1 text-xl font-extrabold text-[#15224B] sm:text-2xl">
              {STUDENT_PROFILE.arithmeticAverage.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Middle row: 3 columns */}
        <div className="grid grid-cols-3 gap-2 pt-1 text-center">
          <div>
            <p className="text-[11px] font-medium leading-tight text-slate-700 sm:text-xs">
              Créditos aprobados
            </p>
            <p className="mt-1 text-lg font-extrabold text-[#15224B] sm:text-xl">
              {STUDENT_PROFILE.approvedCredits}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium leading-tight text-slate-700 sm:text-xs">
              Créditos cursados
            </p>
            <p className="mt-1 text-lg font-extrabold text-[#15224B] sm:text-xl">
              {STUDENT_PROFILE.attemptedCredits}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium leading-tight text-slate-700 sm:text-xs">
              Créditos cargados
            </p>
            <p className="mt-1 text-lg font-extrabold text-[#15224B] sm:text-xl">
              {STUDENT_PROFILE.loadedCredits}
            </p>
          </div>
        </div>

        {/* Bottom progress pill */}
        <div className="flex justify-center pt-1">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-blue-300 bg-blue-50/85 px-5 py-1.5 text-xs font-semibold text-[#1D4ED8] sm:text-sm">
            <span>Porcentaje de Avance:</span>
            <span className="font-extrabold">{progressPct}%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
