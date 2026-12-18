'use client';

import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Search, Calendar } from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import { COMPLEMENTARY_ACTIVITIES } from '@/data/seed';

export default function ActividadesComplementariasPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COMPLEMENTARY_ACTIVITIES;
    return COMPLEMENTARY_ACTIVITIES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.department.toLowerCase().includes(q) ||
        a.performanceLevel.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <MainLayout>
      <div className="space-y-4">
        <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">
          <h1 className="text-center text-lg font-extrabold text-[#15224B]">
            Actividades Complementarias
          </h1>

          {/* KPIs */}
          <div className="mt-4 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5">
              <p className="text-xs font-semibold text-emerald-700">
                Créditos liberados
              </p>
              <p className="mt-1 text-2xl font-extrabold text-[#15803D]">1</p>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5">
              <p className="text-xs font-semibold text-[#2563EB]">
                Pendientes de revisión
              </p>
              <p className="mt-1 text-2xl font-extrabold text-[#15224B]">0</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative mt-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar actividad complementaria..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Activity Cards */}
          <div className="mt-5 space-y-3">
            {filtered.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                No se encontraron actividades complementarias.
              </p>
            ) : (
              filtered.map((act) => (
                <article
                  key={act.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-[#15803D]">
                        <Award className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 className="text-sm font-extrabold uppercase text-[#15224B]">
                          {act.title}
                        </h2>
                        <p className="text-[11px] font-medium text-slate-500">
                          {act.department}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full border border-[#86EFAC] bg-[#DCFCE7] px-3 py-0.5 text-xs font-bold text-[#15803D]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {act.status}
                    </span>
                  </div>

                  <div className="mt-3.5 grid grid-cols-1 gap-2 border-t border-slate-200/70 pt-3 text-xs sm:grid-cols-3">
                    <div>
                      <span className="font-medium text-[#2563EB]">Créditos: </span>
                      <span className="font-bold text-slate-800">
                        {act.credits} crédito
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      <span className="font-semibold text-slate-700">{act.date}</span>
                    </div>
                    <div>
                      <span className="font-medium text-[#2563EB]">
                        Nivel de desempeño:{' '}
                      </span>
                      <span className="font-extrabold text-[#15803D]">
                        {act.performanceLevel}
                      </span>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
