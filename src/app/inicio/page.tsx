'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  MessagesSquare,
  Mail,
  GraduationCap,
  Gamepad2,
  MessageCircle,
  Ticket,
  Coins,
  Calendar,
} from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import CredentialModal from '@/components/CredentialModal';
import AcademicModuleModal from '@/components/AcademicModuleModal';
import { PonyIcon, StudentAvatarSvg } from '@/components/InstitutionalLogos';
import { useSim } from '@/context/SimContext';
import { STUDENT_PROFILE } from '@/data/seed';

const WEEKLY_DAYS = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
] as const;

export default function InicioPage() {
  const { subjects, showToast } = useSim();
  const [credentialOpen, setCredentialOpen] = useState(false);
  const [academicOpen, setAcademicOpen] = useState(false);

  const fullName = `${STUDENT_PROFILE.lastNamePaternal} ${STUDENT_PROFILE.lastNameMaternal} ${STUDENT_PROFILE.firstName}`;
  const progressPct = (
    (STUDENT_PROFILE.approvedCredits / STUDENT_PROFILE.totalProgramCredits) *
    100
  ).toFixed(1);

  const scheduleByDay = useMemo(() => {
    const map: Record<
      string,
      Array<{
        id: string;
        code: string;
        shortName: string;
        startTime: string;
        endTime: string;
        room: string;
      }>
    > = {};
    for (const d of WEEKLY_DAYS) {
      map[d] = [];
    }
    for (const sub of subjects) {
      for (const slot of sub.schedule) {
        if (map[slot.day]) {
          map[slot.day].push({
            id: `${sub.id}-${slot.day}-${slot.startTime}`,
            code: sub.code,
            shortName: sub.shortName,
            startTime: slot.startTime,
            endTime: slot.endTime,
            room: slot.room,
          });
        }
      }
    }
    for (const d of WEEKLY_DAYS) {
      map[d].sort((a, b) => a.startTime.localeCompare(b.startTime));
    }
    return map;
  }, [subjects]);

  return (
    <MainLayout>
      <div className="space-y-5">
        {/* Top Dashboard Grid: Left Profile (4 cols) + Right 3x3 Tiles (8 cols) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* LEFT COLUMN: Student Profile Card */}
          <section className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white p-6 text-center shadow-sm lg:col-span-4">
            {/* Top-left Diagonal Green Ribbon */}
            <div className="pointer-events-none absolute -left-11 top-5 w-40 -rotate-45 bg-[#10B981] py-1 text-center text-[11px] font-bold tracking-wide text-white shadow-xs">
              {STUDENT_PROFILE.status}
            </div>

            <div>
              {/* Avatar */}
              <div className="mx-auto mt-1 h-28 w-28 overflow-hidden rounded-full border-b-4 border-[#3B82F6] bg-[#E6EEF8] shadow-xs">
                <StudentAvatarSvg className="h-full w-full" />
              </div>

              {/* Name & Control Number */}
              <h1 className="mt-4 text-sm font-extrabold uppercase tracking-wide text-[#15224B] sm:text-base">
                {fullName}
              </h1>
              <p className="mt-0.5 text-sm font-semibold italic text-[#2563EB]">
                {STUDENT_PROFILE.controlNumber}
              </p>

              {/* CREDENCIAL Full-Width Navy Button */}
              <button
                type="button"
                onClick={() => setCredentialOpen(true)}
                className="mt-4 w-full rounded-md bg-[#1E3A8A] py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-[#15224B] active:scale-[0.99]"
              >
                CREDENCIAL
              </button>

              {/* 4 Horizontal Metrics */}
              <div className="mt-5 grid grid-cols-4 gap-1 text-center">
                <div>
                  <p className="text-base font-extrabold text-[#15224B]">
                    {STUDENT_PROFILE.semester}
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                    SEMESTRE
                  </p>
                </div>
                <div>
                  <p className="text-base font-extrabold text-[#15224B]">
                    {STUDENT_PROFILE.certifiedAverage.toFixed(2)}
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                    PROMEDIO
                  </p>
                </div>
                <div>
                  <p className="text-base font-extrabold text-[#15224B]">
                    {STUDENT_PROFILE.approvedCredits}
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                    CRÉDITOS
                  </p>
                </div>
                <div>
                  <p className="text-base font-extrabold text-[#15224B]">
                    {progressPct}%
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                    AVANCE
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Italic Career Caption */}
            <p className="mt-5 text-xs italic text-slate-600">
              Estudiante de{' '}
              <span className="font-semibold uppercase text-slate-700">
                {STUDENT_PROFILE.programName}
              </span>
            </p>
          </section>

          {/* RIGHT COLUMN: 3x3 Quick Access Grid */}
          <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-8">
            {/* 1. Mensajes */}
            <Link
              href="/mensajes"
              className="flex min-h-[112px] flex-col items-center justify-center gap-2 rounded-xl bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <MessagesSquare className="h-7 w-7 fill-[#9333EA] text-[#9333EA]" />
              <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                Mensajes
              </span>
            </Link>

            {/* 2. Buzón */}
            <Link
              href="/mensajes"
              className="flex min-h-[112px] flex-col items-center justify-center gap-2 rounded-xl bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <Mail className="h-7 w-7 text-[#2563EB]" />
              <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                Buzón
              </span>
            </Link>

            {/* 3. Académicos -> Opens Modal */}
            <button
              type="button"
              onClick={() => setAcademicOpen(true)}
              className="flex min-h-[112px] flex-col items-center justify-center gap-2 rounded-xl bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <GraduationCap className="h-7 w-7 text-[#4F46E5]" />
              <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                Académicos
              </span>
            </button>

            {/* 4. Pony CV */}
            <button
              type="button"
              onClick={() =>
                showToast('Pony CV — Currículum Estudiantil ITM próximamente', 'info')
              }
              className="flex min-h-[112px] flex-col items-center justify-center gap-2 rounded-xl bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative">
                <PonyIcon className="h-7 w-7 text-slate-600" />
                <span className="absolute -right-4 -top-2 rounded-full bg-red-500 px-1.5 py-0.5 text-[9px] font-bold leading-none text-white shadow-xs">
                  New
                </span>
              </div>
              <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                Pony CV
              </span>
            </button>

            {/* 5. Titulación */}
            <Link
              href="/titulacion"
              className="flex min-h-[112px] flex-col items-center justify-center gap-2 rounded-xl bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <GraduationCap className="h-7 w-7 text-[#84CC16]" />
              <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                Titulación
              </span>
            </Link>

            {/* 6. Didácticas */}
            <button
              type="button"
              onClick={() =>
                showToast('Módulo de Actividades Didácticas disponible en periodo escolar', 'info')
              }
              className="flex min-h-[112px] flex-col items-center justify-center gap-2 rounded-xl bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <Gamepad2 className="h-7 w-7 text-[#F59E0B]" />
              <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                Didácticas
              </span>
            </button>

            {/* 7. Anuncios */}
            <button
              type="button"
              onClick={() =>
                showToast('No hay anuncios institucionales nuevos por el momento', 'info')
              }
              className="flex min-h-[112px] flex-col items-center justify-center gap-2 rounded-xl bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <MessageCircle className="h-7 w-7 fill-[#06B6D4] text-[#06B6D4]" />
              <span className="text-xs font-semibold text-slate-500 sm:text-sm">
                Anuncios
              </span>
            </button>

            {/* 8. Eventos (Light Cyan Background + Ticket Icon + Red Badge 1) */}
            <Link
              href="/eventos"
              className="flex min-h-[112px] flex-col items-center justify-center gap-2 rounded-xl bg-[#CCFBF1] p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative">
                <Ticket className="h-7 w-7 text-[#7E22CE]" />
                <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-xs">
                  1
                </span>
              </div>
              <span className="text-xs font-bold text-[#15224B] sm:text-sm">
                Eventos
              </span>
            </Link>

            {/* 9. Créditos Complementarios */}
            <Link
              href="/actividades-complementarias"
              className="col-span-2 flex min-h-[112px] flex-col items-center justify-center gap-2 rounded-xl bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:col-span-1"
            >
              <Coins className="h-7 w-7 text-[#06B6D4]" />
              <span className="text-xs font-semibold text-slate-700 sm:text-sm">
                Créditos Complementarios
              </span>
            </Link>
          </section>
        </div>

        {/* BOTTOM FULL-WIDTH SECTION: Weekly Calendar */}
        <section className="rounded-2xl bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Link
              href="/horario"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#7E22CE] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#7E22CE] transition hover:bg-purple-50"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Calendario</span>
            </Link>
          </div>

          <h2 className="mt-2 text-center text-sm font-extrabold uppercase tracking-wide text-[#15224B]">
            AGOSTO - DICIEMBRE / 2026
          </h2>

          {/* 6 Horizontal Columns: Lunes - Sábado */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {WEEKLY_DAYS.map((day) => {
              const isToday = day === 'Viernes';
              const items = scheduleByDay[day] || [];

              return (
                <div
                  key={day}
                  className={`flex min-h-[118px] flex-col rounded-xl p-3 text-center transition ${
                    isToday
                      ? 'bg-[#8B95A5] text-white shadow-sm'
                      : 'bg-[#F1F5F9] text-slate-800'
                  }`}
                >
                  <p
                    className={`text-sm font-bold ${
                      isToday ? 'text-white' : 'text-[#15224B]'
                    }`}
                  >
                    {day}
                  </p>

                  {items.length === 0 ? (
                    <div className="flex flex-1 items-center justify-center py-3">
                      <p
                        className={`text-xs ${
                          isToday ? 'text-slate-100' : 'text-slate-500'
                        }`}
                      >
                        No hay actividades
                      </p>
                    </div>
                  ) : (
                    <div className="mt-2.5 space-y-1.5 text-left">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className={`rounded-lg px-2 py-1.5 text-[10px] leading-tight ${
                            isToday
                              ? 'bg-white/15 text-white'
                              : 'bg-white text-slate-700 shadow-2xs'
                          }`}
                        >
                          <p className="font-bold truncate">{item.shortName}</p>
                          <p
                            className={`mt-0.5 flex items-center justify-between ${
                              isToday ? 'text-slate-100' : 'text-slate-500'
                            }`}
                          >
                            <span>{item.startTime}</span>
                            <span className="font-bold">{item.room}</span>
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Modals */}
      <CredentialModal
        open={credentialOpen}
        onClose={() => setCredentialOpen(false)}
      />
      <AcademicModuleModal
        open={academicOpen}
        onClose={() => setAcademicOpen(false)}
      />
    </MainLayout>
  );
}
