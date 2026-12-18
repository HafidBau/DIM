'use client';

import React, { useMemo } from 'react';
import { CalendarDays, ChevronDown } from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import StudentAcademicShell from '@/components/StudentAcademicShell';
import { useSim } from '@/context/SimContext';
import { DAYS_OF_WEEK, DayOfWeek } from '@/data/seed';

export default function HorarioPage() {
  const { subjects, selectedDay, setSelectedDay } = useSim();

  const dayClasses = useMemo(() => {
    const items: Array<{
      id: string;
      startTime: string;
      endTime: string;
      code: string;
      shortName: string;
      group: string;
      room: string;
      fullName: string;
    }> = [];

    for (const sub of subjects) {
      for (const slot of sub.schedule) {
        if (slot.day === selectedDay) {
          items.push({
            id: `${sub.id}-${slot.day}-${slot.startTime}`,
            startTime: slot.startTime,
            endTime: slot.endTime,
            code: sub.code,
            shortName: sub.shortName,
            group: sub.group,
            room: slot.room,
            fullName: sub.name,
          });
        }
      }
    }

    return items.sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, [subjects, selectedDay]);

  return (
    <MainLayout>
      <StudentAcademicShell active="curso">
        <div className="space-y-4">
        <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-4 text-center">
            <h1 className="text-lg font-extrabold text-[#15224B]">
              Horario de Clases
            </h1>
            <p className="text-xs font-semibold text-[#7E22CE]">
              AGOSTO - DICIEMBRE / 2026
            </p>
          </div>

          {/* Day Selector */}
          <div className="mx-auto max-w-sm">
            <label
              htmlFor="day-select"
              className="mb-1.5 block text-center text-sm font-medium text-[#2563EB]"
            >
              Selecciona un día
            </label>
            <div className="relative">
              <select
                id="day-select"
                value={selectedDay}
                onChange={(e) => setSelectedDay(e.target.value as DayOfWeek)}
                className="w-full appearance-none rounded-xl border border-slate-300 bg-white px-4 py-2.5 pr-10 text-center text-sm font-semibold text-[#15224B] shadow-xs focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-100"
              >
                {DAYS_OF_WEEK.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#15224B]" />
            </div>
          </div>

          {/* Wide Navy Day Banner */}
          <div className="mt-5 rounded-xl bg-[#15224B] py-3 text-center text-sm font-extrabold uppercase tracking-widest text-white shadow-sm">
            {selectedDay}
          </div>

          {/* Schedule Blocks */}
          <div className="mt-4 space-y-3">
            {dayClasses.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-10 text-center">
                <CalendarDays className="h-9 w-9 text-slate-400" />
                <p className="mt-2 text-sm font-semibold text-slate-600">
                  Sin clases programadas para el día {selectedDay}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">
                  Selecciona otro día de la semana para consultar tus bloques horarios.
                </p>
              </div>
            ) : (
              dayClasses.map((block) => (
                <article
                  key={block.id}
                  title={block.fullName}
                  className="rounded-xl border border-[#1E293B] bg-[#DBEAFE] px-4 py-3.5 text-center shadow-xs transition hover:brightness-[0.98]"
                >
                  <p className="text-xs font-bold tracking-wide text-[#15224B] sm:text-sm">
                    {block.startTime} - {block.endTime}
                  </p>
                  <p className="mt-1 text-xs font-extrabold tracking-wider text-[#1D4ED8]">
                    {block.code}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase text-slate-800 sm:text-sm">
                    {block.shortName} / {block.group}
                  </p>
                  <p className="mt-1 text-sm font-extrabold text-[#15224B]">
                    {block.room}
                  </p>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
      </StudentAcademicShell>
    </MainLayout>
  );
}
