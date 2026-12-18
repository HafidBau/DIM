'use client';

import React from 'react';
import { FileBadge, Lock } from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import { STUDENT_PROFILE } from '@/data/seed';

export default function CertificadosPage() {
  const required = 250;
  const current = STUDENT_PROFILE.approvedCredits;
  const pct = Math.min(100, Math.round((current / required) * 100));

  return (
    <MainLayout>
      <div className="space-y-4">
        <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
          <h1 className="text-center text-lg font-extrabold text-[#15224B]">
            Certificados y Egreso
          </h1>

          {/* Dashed Border Card */}
          <div className="mt-5 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/30 p-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-[#D97706]">
              <FileBadge className="h-7 w-7" />
            </div>

            <h2 className="mt-3 text-base font-extrabold text-[#15224B]">
              Certificado de Egreso
            </h2>

            <div className="mt-2 flex justify-center">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-3.5 py-1 text-xs font-bold text-[#D97706]">
                <Lock className="h-3.5 w-3.5" />
                No disponible
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-slate-700">
              Requiere mínimo 250 créditos.
            </p>

            {/* Progress indicator */}
            <div className="mx-auto mt-4 max-w-xs">
              <div className="flex justify-between text-xs font-semibold text-slate-500">
                <span>Créditos aprobados: {current}</span>
                <span>Meta: {required}</span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-amber-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                Te faltan {Math.max(0, required - current)} créditos para habilitar la solicitud.
              </p>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
