'use client';

import React, { useState } from 'react';
import {
  Info,
  CloudDownload,
  Check,
  X,
  CheckCircle2,
  BookMarked,
} from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import StudentAcademicShell from '@/components/StudentAcademicShell';
import { useSim } from '@/context/SimContext';
import { CurrentSubject } from '@/data/seed';

export default function CargaAcademicaPage() {
  const { subjects, signConformity, signSyllabus, showToast } = useSim();

  const [conformityModalSubject, setConformityModalSubject] =
    useState<CurrentSubject | null>(null);
  const [syllabusModalSubject, setSyllabusModalSubject] =
    useState<CurrentSubject | null>(null);

  const handleDownload = () => {
    showToast('Generando Carga Académica (AGOSTO - DICIEMBRE / 2026)...', 'info');
    if (typeof window !== 'undefined') {
      setTimeout(() => {
        window.print();
      }, 350);
    }
  };

  return (
    <MainLayout>
      <StudentAcademicShell active="carga">
        <div className="space-y-4">
        {/* Alert Banner 1: CONFORMIDAD */}
        <div className="flex items-start gap-3 rounded-2xl border-l-[6px] border-[#2563EB] bg-blue-50/95 p-4 text-xs leading-relaxed text-slate-700 shadow-sm sm:text-sm">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-white">
            <Info className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="font-bold uppercase text-[#1D4ED8]">CONFORMIDAD</p>
            <p className="mt-0.5">
              Al dar clic en el botón <strong className="text-[#1D4ED8]">Conformidad</strong>{' '}
              manifiestas estar de acuerdo con la calificación final asentada por tu docente en la asignatura correspondiente.
            </p>
          </div>
        </div>

        {/* Alert Banner 2: FIRMA DE ENTERADO */}
        <div className="flex items-start gap-3 rounded-2xl border-l-[6px] border-[#7E22CE] bg-purple-50/95 p-4 text-xs leading-relaxed text-slate-700 shadow-sm sm:text-sm">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7E22CE] text-white">
            <Info className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="font-bold uppercase text-[#7E22CE]">FIRMA DE ENTERADO</p>
            <p className="mt-0.5">
              Al dar clic en <strong className="text-[#7E22CE]">Enterado</strong> confirmas haber recibido y revisado la instrumentación didáctica, temario y criterios de evaluación de la asignatura.
            </p>
          </div>
        </div>

        {/* Main Carga Académica Container */}
        <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col items-center justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row">
            <div className="text-center sm:text-left">
              <h1 className="text-lg font-extrabold text-[#15224B]">
                Carga Académica
              </h1>
              <p className="text-xs font-semibold text-[#7E22CE]">
                AGOSTO - DICIEMBRE / 2026
              </p>
            </div>

            <button
              type="button"
              onClick={handleDownload}
              className="no-print inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#15224B] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#1E3168] active:scale-[0.99] sm:w-auto sm:text-sm"
            >
              <CloudDownload className="h-4 w-4" />
              <span>Descargar Carga Académica</span>
            </button>
          </div>

          {/* Subject Cards */}
          <div className="mt-5 space-y-4">
            {subjects.map((subject) => (
              <article
                key={subject.id}
                className="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-4 text-center shadow-xs"
              >
                <div className="space-y-3">
                  {/* Asignatura */}
                  <div>
                    <p className="text-xs font-medium text-[#2563EB]">Asignatura</p>
                    <p className="mt-0.5 text-sm font-bold uppercase text-[#15224B]">
                      {subject.code} — {subject.name}
                    </p>
                  </div>

                  {/* Grupo & Créditos */}
                  <div className="grid grid-cols-2 gap-3 border-t border-slate-200/70 pt-2.5">
                    <div>
                      <p className="text-xs font-medium text-[#2563EB]">Grupo</p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-800">
                        {subject.group}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#2563EB]">Créditos</p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-800">
                        {subject.credits}
                      </p>
                    </div>
                  </div>

                  {/* Docente */}
                  <div className="border-t border-slate-200/70 pt-2.5">
                    <p className="text-xs font-medium text-[#2563EB]">Docente</p>
                    <p className="mt-0.5 text-xs font-semibold uppercase text-slate-800 sm:text-sm">
                      {subject.teacher}
                    </p>
                  </div>

                  {/* Calificación & Tipo Evaluación */}
                  <div className="grid grid-cols-2 gap-3 border-t border-slate-200/70 pt-2.5">
                    <div>
                      <p className="text-xs font-medium text-[#2563EB]">
                        Calificación
                      </p>
                      <p
                        className={`mt-0.5 text-lg font-extrabold ${
                          subject.finalGrade >= 70
                            ? 'text-[#15803D]'
                            : 'text-[#DC2626]'
                        }`}
                      >
                        {subject.finalGrade}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#2563EB]">
                        Tipo Evaluación
                      </p>
                      <p className="mt-1 text-xs font-bold text-[#2563EB]">
                        {subject.courseType}
                      </p>
                      <p className="text-[10px] font-medium text-slate-500">
                        {subject.evaluationType}
                      </p>
                    </div>
                  </div>

                  {/* Conformidad */}
                  <div className="border-t border-slate-200/70 pt-3">
                    <p className="mb-1.5 text-xs font-medium text-[#2563EB]">
                      Conformidad
                    </p>
                    {subject.conformitySigned ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#86EFAC] bg-[#DCFCE7] px-4 py-1.5 text-xs font-semibold text-[#15803D]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Estoy conforme con la calificación
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConformityModalSubject(subject)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-[#2563EB] bg-white px-5 py-1.5 text-xs font-bold text-[#2563EB] transition hover:bg-blue-50 active:scale-95"
                      >
                        <Check className="h-3.5 w-3.5 stroke-[2.8]" />
                        <span>Conformidad</span>
                      </button>
                    )}
                  </div>

                  {/* Firma de enterado */}
                  <div className="border-t border-slate-200/70 pt-3">
                    <p className="mb-1.5 text-xs font-medium text-[#2563EB]">
                      Firma de enterado
                    </p>
                    {subject.syllabusSignedDate ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#86EFAC] bg-[#DCFCE7] px-4 py-1.5 text-xs font-semibold text-[#15803D]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Enterado ({subject.syllabusSignedDate})
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSyllabusModalSubject(subject)}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border-2 border-[#7E22CE] bg-white px-5 py-2 text-xs font-bold text-[#7E22CE] transition hover:bg-purple-50 active:scale-[0.99]"
                      >
                        <Check className="h-3.5 w-3.5 stroke-[2.8]" />
                        <span>Enterado</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
      </StudentAcademicShell>

      {/* Modal: Conformidad de... */}
      {conformityModalSubject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-[1px]"
          onClick={() => setConformityModalSubject(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-extrabold text-[#15224B]">
                  Conformidad de calificación
                </h2>
                <p className="mt-0.5 text-xs font-semibold text-[#2563EB]">
                  {conformityModalSubject.code}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConformityModalSubject(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="my-5 text-center">
              <p className="text-sm font-bold uppercase text-slate-800">
                {conformityModalSubject.name}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Docente: {conformityModalSubject.teacher}
              </p>

              <div className="mt-4 inline-flex flex-col items-center rounded-2xl border border-emerald-200 bg-emerald-50/70 px-8 py-3">
                <span className="text-xs font-semibold text-slate-600">
                  Calificación
                </span>
                <span className="text-3xl font-extrabold text-[#15803D]">
                  {conformityModalSubject.finalGrade}
                </span>
              </div>

              <p className="mt-4 text-xs text-slate-600">
                ¿Confirmas que estás conforme con la calificación final obtenida en esta asignatura?
              </p>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setConformityModalSubject(null)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-[#DC2626] bg-white px-4 py-2 text-xs font-bold text-[#DC2626] transition hover:bg-red-50"
              >
                <X className="h-4 w-4" />
                <span>Cancelar</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  signConformity(conformityModalSubject.id);
                  setConformityModalSubject(null);
                }}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-[#2563EB] bg-white px-4 py-2 text-xs font-bold text-[#2563EB] transition hover:bg-blue-50"
              >
                <Check className="h-4 w-4" />
                <span>Confirmar</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Enterado de... */}
      {syllabusModalSubject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-[1px]"
          onClick={() => setSyllabusModalSubject(null)}
        >
          <div
            className="flex max-h-[88vh] w-full max-w-lg flex-col rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 p-5 pb-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-[#7E22CE]">
                  <BookMarked className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="text-base font-extrabold text-[#15224B]">
                    Enterado de {syllabusModalSubject.code}
                  </h2>
                  <p className="text-xs font-bold uppercase text-[#7E22CE]">
                    {syllabusModalSubject.name}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSyllabusModalSubject(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4 text-xs text-slate-700 sm:text-sm">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-bold text-[#2563EB]">Objetivo</p>
                <p className="mt-1">{syllabusModalSubject.syllabus.objetivo}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-bold text-[#2563EB]">Aportación al perfil</p>
                <p className="mt-1">{syllabusModalSubject.syllabus.aportacion}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-bold text-[#2563EB]">Relación con otras asignaturas</p>
                <p className="mt-1">{syllabusModalSubject.syllabus.relacion}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-[#2563EB]">Temario</p>
                  <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-bold text-[#7E22CE]">
                    Unidades: {syllabusModalSubject.syllabus.unidades}
                  </span>
                </div>
                <ul className="mt-1.5 space-y-1 pl-1">
                  {syllabusModalSubject.syllabus.temario.map((tema) => (
                    <li key={tema} className="text-slate-700">
                      {tema}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-bold text-[#2563EB]">Estrategias didácticas y evaluación</p>
                <p className="mt-1">{syllabusModalSubject.syllabus.estrategias}</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 border-t border-slate-100 p-4">
              <button
                type="button"
                onClick={() => setSyllabusModalSubject(null)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-[#DC2626] bg-white px-4 py-2 text-xs font-bold text-[#DC2626] transition hover:bg-red-50"
              >
                <X className="h-4 w-4" />
                <span>Cancelar</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  signSyllabus(syllabusModalSubject.id);
                  setSyllabusModalSubject(null);
                }}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-[#7E22CE] bg-[#7E22CE] px-4 py-2 text-xs font-bold text-white transition hover:bg-purple-800"
              >
                <Check className="h-4 w-4" />
                <span>Confirmar Enterado</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
