'use client';

import React, { useState } from 'react';
import { Mail, Search, Inbox } from 'lucide-react';
import MainLayout from '@/components/MainLayout';

export default function MensajesPage() {
  const [query, setQuery] = useState('');
  const [pageSize, setPageSize] = useState('50');

  return (
    <MainLayout>
      <div className="space-y-4">
        <section className="rounded-2xl bg-white p-4 shadow-sm sm:p-6">
          <div className="flex items-center justify-center gap-2">
            <Mail className="h-5 w-5 text-[#7E22CE]" />
            <h1 className="text-lg font-extrabold text-[#7E22CE]">
              Conversaciones
            </h1>
          </div>

          {/* Purple-bordered Search */}
          <div className="relative mt-4">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9333EA]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar conversación ..."
              className="w-full rounded-xl border-2 border-[#9333EA] bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#7E22CE] focus:outline-none focus:ring-2 focus:ring-purple-100"
            />
          </div>

          {/* Counter & Pagination */}
          <div className="mt-4 flex items-center justify-between border-b border-slate-100 pb-3 text-xs font-semibold text-slate-500">
            <span>0 elementos</span>
            <div className="flex items-center gap-2">
              <span>Mostrar:</span>
              <select
                value={pageSize}
                onChange={(e) => setPageSize(e.target.value)}
                aria-label="Elementos por página"
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-[#15224B] focus:border-[#7E22CE] focus:outline-none"
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
            </div>
          </div>

          {/* Empty State */}
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-50 text-[#9333EA]">
              <Inbox className="h-8 w-8" />
            </div>
            <p className="mt-3 text-sm font-bold text-slate-700">
              No se encontraron conversaciones
            </p>
            <p className="mt-1 max-w-xs text-xs text-slate-400">
              Cuando recibas mensajes de tus docentes o departamentos escolares aparecerán en este buzón.
            </p>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
