'use client';

import React, { useMemo, useState } from 'react';
import { Info, Search, Building2, ClipboardList, X, CheckCircle2 } from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import { SOCIAL_SERVICE_DATA } from '@/data/seed';

export default function ServicioSocialPage() {
  const [query, setQuery] = useState('');
  const [modalMode, setModalMode] = useState<'info' | 'tracking' | null>(null);

  const placement = SOCIAL_SERVICE_DATA.placements[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SOCIAL_SERVICE_DATA.placements;
    return SOCIAL_SERVICE_DATA.placements.filter(
      (p) =>
        p.institution.toLowerCase().includes(q) ||
        p.folio.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <MainLayout>
      <div className="space-y-4">
        {/* Informative Banner with Turquoise-Blue Gradient */}
        <section className="rounded-2xl bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-600 p-4 text-white shadow-sm sm:p-5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/20">
              <Info className="h-4 w-4 text-white" />
            </span>
            <div>
              <h1 className="text-sm font-extrabold uppercase tracking-wide sm:text-base">
                Servicio Social
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-cyan-50 sm:text-sm">
                Para realizar tu Servicio Social es indispensable contar con al menos el{' '}
                <strong className="font-extrabold text-white">
                  70 % de avance académico
                </strong>{' '}
                en créditos aprobados. Tu avance actual es de{' '}
                <strong className="font-extrabold text-white">
                  {SOCIAL_SERVICE_DATA.currentPercentage}%
                </strong>
                .
              </p>
            </div>
          </div>
        </section>

        {/* Main Card */}
        <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">
          {/* Search */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar dependencia o folio..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Placement Cards */}
          <div className="mt-5 space-y-3">
            {filtered.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                No se encontraron registros de Servicio Social.
              </p>
            ) : (
              filtered.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#15224B]">
                        <Building2 className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                          {item.type} ({item.folio})
                        </span>
                        <h2 className="mt-1.5 text-sm font-extrabold text-[#15224B] sm:text-base">
                          {item.institution}
                        </h2>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {item.program}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setModalMode('info')}
                      title="Ver detalles de la plaza"
                      aria-label="Ver detalles de la plaza"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#2563EB] bg-white text-[#2563EB] transition hover:bg-blue-50"
                    >
                      <Info className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#86EFAC] bg-[#DCFCE7] px-3 py-0.5 text-xs font-semibold text-[#15803D]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {item.status} ({item.hoursCompleted}/{item.hoursRequired} hrs)
                    </span>

                    <button
                      type="button"
                      onClick={() => setModalMode('tracking')}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#15224B] px-4 py-2 text-xs font-bold tracking-wide text-white shadow-xs transition hover:bg-[#1E3168]"
                    >
                      <ClipboardList className="h-3.5 w-3.5" />
                      <span>SEGUIMIENTO</span>
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Info / Tracking Modal */}
      {modalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4"
          onClick={() => setModalMode(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold uppercase text-[#15224B]">
                {modalMode === 'info'
                  ? `Detalle de Plaza (${placement.folio})`
                  : `Seguimiento — ${placement.folio}`}
              </h3>
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {modalMode === 'info' ? (
              <div className="mt-4 space-y-2.5 text-xs text-slate-700 sm:text-sm">
                <p>
                  <span className="font-semibold text-[#2563EB]">Dependencia: </span>
                  {placement.institution}
                </p>
                <p>
                  <span className="font-semibold text-[#2563EB]">Modalidad: </span>
                  {placement.type}
                </p>
                <p>
                  <span className="font-semibold text-[#2563EB]">Programa: </span>
                  {placement.program}
                </p>
                <p>
                  <span className="font-semibold text-[#2563EB]">Responsable: </span>
                  {placement.supervisor}
                </p>
                <p>
                  <span className="font-semibold text-[#2563EB]">Ubicación: </span>
                  {placement.location}
                </p>
                <p>
                  <span className="font-semibold text-[#2563EB]">Periodo: </span>
                  {placement.startDate} al {placement.endDate}
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-xs sm:text-sm">
                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="flex items-center justify-between font-bold text-[#15224B]">
                    <span>Avance de horas</span>
                    <span>
                      {placement.hoursCompleted} / {placement.hoursRequired} hrs (50%)
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full w-1/2 rounded-full bg-[#00B87C]" />
                  </div>
                </div>
                <ul className="space-y-2">
                  <li className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-3 py-2">
                    <span className="font-semibold text-slate-700">1er Reporte Bimestral</span>
                    <span className="font-bold text-[#15803D]">Aprobado</span>
                  </li>
                  <li className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2">
                    <span className="font-semibold text-slate-700">2do Reporte Bimestral</span>
                    <span className="font-bold text-[#D97706]">En captura</span>
                  </li>
                  <li className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="font-semibold text-slate-500">3er Reporte y Carta de Terminación</span>
                    <span className="font-semibold text-slate-400">Pendiente</span>
                  </li>
                </ul>
              </div>
            )}

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="rounded-full bg-[#15224B] px-5 py-2 text-xs font-bold text-white"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
