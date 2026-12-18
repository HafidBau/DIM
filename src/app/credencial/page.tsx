'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  IdCard,
  Mail,
  MessageSquare,
  Award,
  Calendar,
  Copy,
  Clock,
  MapPin,
} from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import CredentialModal from '@/components/CredentialModal';
import { useSim } from '@/context/SimContext';
import { STUDENT_PROFILE } from '@/data/seed';
import { StudentAvatarSvg } from '@/components/InstitutionalLogos';

function to12Hour(time24: string): string {
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${String(h12).padStart(2, '0')}:${mStr} ${period}`;
}

export default function CredencialPage() {
  const { subjects, showToast } = useSim();
  const [credentialOpen, setCredentialOpen] = useState(false);

  const fullName = `${STUDENT_PROFILE.lastNamePaternal} ${STUDENT_PROFILE.lastNameMaternal} ${STUDENT_PROFILE.firstName}`;
  const progressPct = (
    (STUDENT_PROFILE.approvedCredits / STUDENT_PROFILE.totalProgramCredits) *
    100
  ).toFixed(1);

  // Today is Martes (2026-12-15) -> show Martes agenda
  const agendaDay = 'Martes';
  const todayClasses = useMemo(() => {
    const list: Array<{
      id: string;
      code: string;
      name: string;
      room: string;
      startTime: string;
      endTime: string;
      group: string;
    }> = [];
    for (const sub of subjects) {
      for (const slot of sub.schedule) {
        if (slot.day === agendaDay) {
          list.push({
            id: `${sub.id}-${slot.startTime}`,
            code: sub.code,
            name: sub.name,
            room: slot.room,
            startTime: slot.startTime,
            endTime: slot.endTime,
            group: sub.group,
          });
        }
      }
    }
    return list.sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [subjects]);

  const handleCopyEmail = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(STUDENT_PROFILE.institutionalEmail).catch(() => {});
    }
    showToast(`Correo copiado: ${STUDENT_PROFILE.institutionalEmail}`, 'info');
  };

  return (
    <MainLayout>
      <div className="space-y-4">
        {/* Main Profile & Credential Hero Card with Diagonal Green Ribbon */}
        <section className="relative overflow-hidden rounded-2xl bg-white p-5 text-center shadow-sm sm:p-6">
          {/* Diagonal Green Ribbon */}
          <div className="pointer-events-none absolute -right-11 top-6 w-40 rotate-45 bg-[#15803D] py-1 text-center text-[10px] font-bold uppercase tracking-wider text-white shadow">
            {STUDENT_PROFILE.status}
          </div>

          {/* Avatar */}
          <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-4 border-blue-100 bg-slate-100 shadow-md">
            <StudentAvatarSvg className="h-full w-full" />
          </div>

          <h1 className="mt-3 text-base font-extrabold uppercase text-[#15224B] sm:text-lg">
            {fullName}
          </h1>
          <p className="text-sm font-bold text-[#2563EB]">
            {STUDENT_PROFILE.controlNumber}
          </p>
          <p className="mt-1 text-xs font-semibold uppercase text-slate-500">
            {STUDENT_PROFILE.programName}
          </p>

          {/* CREDENCIAL Button */}
          <div className="mt-4 flex justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setCredentialOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#15224B] px-6 py-2.5 text-xs font-extrabold tracking-wider text-white shadow-md transition hover:bg-[#1E3168] active:scale-95"
            >
              <IdCard className="h-4 w-4" />
              <span>CREDENCIAL</span>
            </button>
            <Link
              href="/perfil"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#15224B] bg-white px-5 py-2.5 text-xs font-bold text-[#15224B] transition hover:bg-slate-50"
            >
              <span>Ver Expediente</span>
            </Link>
          </div>

          {/* 4 Horizontal KPIs */}
          <div className="mt-5 grid grid-cols-4 gap-2 border-t border-slate-100 pt-4">
            <div className="rounded-xl bg-slate-50 p-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                SEMESTRE
              </p>
              <p className="mt-0.5 text-base font-extrabold text-[#15224B] sm:text-lg">
                {STUDENT_PROFILE.semester}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                PROMEDIO
              </p>
              <p className="mt-0.5 text-base font-extrabold text-[#15224B] sm:text-lg">
                {STUDENT_PROFILE.certifiedAverage.toFixed(2)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                CRÉDITOS
              </p>
              <p className="mt-0.5 text-base font-extrabold text-[#15224B] sm:text-lg">
                {STUDENT_PROFILE.approvedCredits}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                AVANCE
              </p>
              <p className="mt-0.5 text-base font-extrabold text-[#15803D] sm:text-lg">
                {progressPct}%
              </p>
            </div>
          </div>
        </section>

        {/* Quick-Access Cards */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Link
            href="/mensajes"
            className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm transition hover:bg-purple-50/40"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-[#7E22CE]">
              <MessageSquare className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#15224B]">Mensajes</p>
              <p className="text-xs text-slate-500">0 conversaciones</p>
            </div>
          </Link>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="flex items-center gap-3 rounded-2xl bg-white p-4 text-left shadow-sm transition hover:bg-blue-50/50"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#2563EB]">
              <Mail className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1">
                <p className="text-sm font-bold text-[#15224B]">Correo</p>
                <Copy className="h-3 w-3 text-slate-400" />
              </div>
              <p className="truncate text-xs text-slate-500">
                {STUDENT_PROFILE.institutionalEmail}
              </p>
            </div>
          </button>

          <Link
            href="/actividades-complementarias"
            className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm transition hover:bg-emerald-50/40"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-[#00B87C]">
              <Award className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#15224B]">
                Créditos Complementarios
              </p>
              <p className="text-xs text-slate-500">1 crédito liberado</p>
            </div>
          </Link>
        </section>

        {/* Agenda del Día Widget */}
        <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-sm font-extrabold uppercase tracking-wide text-[#15224B]">
                Agenda del Día — {agendaDay}
              </h2>
              <p className="text-xs font-bold text-[#7E22CE]">
                AGOSTO-DICIEMBRE / 2026
              </p>
            </div>
            <Link
              href="/horario"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#15224B] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#1E3168]"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Calendario</span>
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {todayClasses.map((item) => (
              <div
                key={item.id}
                className="relative rounded-xl bg-slate-50/80 p-3.5 shadow-xs"
              >
                {/* Mint green L-shaped corner accents (#10B981) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-4 w-4 rounded-tl-xl border-l-[3px] border-t-[3px] border-[#10B981]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 rounded-br-xl border-b-[3px] border-r-[3px] border-[#10B981]"
                />

                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-extrabold uppercase text-[#15224B]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs italic font-semibold text-[#2563EB]">
                      <MapPin className="h-3.5 w-3.5 not-italic" />
                      Salón: {item.room} • Grupo {item.group}
                    </p>
                  </div>

                  <div className="mt-1 inline-flex items-center gap-1 self-start rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-700 shadow-xs sm:mt-0 sm:self-center">
                    <Clock className="h-3.5 w-3.5 text-[#10B981]" />
                    <span>
                      {to12Hour(item.startTime)} - {to12Hour(item.endTime)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Digital Student ID Modal */}
      <CredentialModal
        open={credentialOpen}
        onClose={() => setCredentialOpen(false)}
      />
    </MainLayout>
  );
}
