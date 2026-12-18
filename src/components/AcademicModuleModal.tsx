'use client';

import React from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  X,
  CalendarClock,
  FileText,
  ListOrdered,
  LayoutGrid,
  ArrowRight,
} from 'lucide-react';

interface AcademicModuleModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AcademicModuleModal({
  open,
  onClose,
}: AcademicModuleModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-[#15224B] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-[#15224B] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
              <GraduationCap className="h-5 w-5" />
            </span>
            <h2 className="text-base font-bold text-[#15224B] sm:text-lg">
              Módulo Académico
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar módulo académico"
            className="flex h-8 w-10 items-center justify-center rounded-md bg-[#15224B] text-white transition hover:bg-[#1E3168]"
          >
            <X className="h-4 w-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium text-slate-500 sm:text-sm">
            Selecciona la sección académica a la que deseas acceder:
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* 1. Horario */}
            <Link
              href="/horario"
              onClick={onClose}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-blue-300 hover:shadow-md"
            >
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                  <CalendarClock className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-sm font-bold text-[#15224B]">Horario</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  Consulta tus materias, aulas y horas de clase.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] group-hover:translate-x-0.5 transition">
                Ir a Horario <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            {/* 2. Curso Actual (Highlighted with Amber Border) */}
            <Link
              href="/carga-academica"
              onClick={onClose}
              className="group flex flex-col justify-between rounded-xl border-2 border-amber-400 bg-white p-4 shadow-xs transition hover:bg-amber-50/20 hover:shadow-md"
            >
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F59E0B] text-white shadow-xs">
                  <FileText className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-sm font-bold text-[#D97706]">
                  Curso Actual
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  Consulta tus materias inscritas y calificaciones parciales.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#D97706] group-hover:translate-x-0.5 transition">
                Ir a Curso Actual <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            {/* 3. Kardex */}
            <Link
              href="/kardex"
              onClick={onClose}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-purple-300 hover:shadow-md"
            >
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-[#7E22CE]">
                  <ListOrdered className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-sm font-bold text-[#15224B]">Kardex</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  Revisa tu historial de calificaciones y promedio.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#7E22CE] group-hover:translate-x-0.5 transition">
                Ir a Kardex <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            {/* 4. Retícula */}
            <Link
              href="/reticula"
              onClick={onClose}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-emerald-300 hover:shadow-md"
            >
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#059669]">
                  <LayoutGrid className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-sm font-bold text-[#15224B]">Retícula</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  Visualiza el avance en tu mapa curricular.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#059669] group-hover:translate-x-0.5 transition">
                Ir a Retícula <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
