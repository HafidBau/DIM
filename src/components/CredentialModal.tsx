'use client';

import React from 'react';
import { X } from 'lucide-react';
import { STUDENT_PROFILE } from '@/data/seed';
import {
  InstitutionalBrandOval,
  StudentAvatarSvg,
} from '@/components/InstitutionalLogos';

function QrCodeSvg() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-28 w-28"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Código QR de credencial estudiantil"
    >
      <rect width="120" height="120" rx="8" fill="#FFFFFF" />
      <rect x="10" y="10" width="28" height="28" rx="3" fill="none" stroke="#15224B" strokeWidth="5" />
      <rect x="18" y="18" width="12" height="12" fill="#15224B" />
      <rect x="82" y="10" width="28" height="28" rx="3" fill="none" stroke="#15224B" strokeWidth="5" />
      <rect x="90" y="18" width="12" height="12" fill="#15224B" />
      <rect x="10" y="82" width="28" height="28" rx="3" fill="none" stroke="#15224B" strokeWidth="5" />
      <rect x="18" y="90" width="12" height="12" fill="#15224B" />
      <g fill="#15224B">
        <rect x="46" y="12" width="6" height="6" />
        <rect x="58" y="12" width="6" height="6" />
        <rect x="70" y="12" width="6" height="6" />
        <rect x="46" y="24" width="12" height="6" />
        <rect x="64" y="24" width="6" height="6" />
        <rect x="46" y="36" width="6" height="12" />
        <rect x="58" y="42" width="12" height="6" />
        <rect x="12" y="46" width="12" height="6" />
        <rect x="30" y="46" width="6" height="12" />
        <rect x="18" y="58" width="6" height="12" />
        <rect x="42" y="54" width="12" height="6" />
        <rect x="60" y="54" width="6" height="18" />
        <rect x="72" y="48" width="12" height="6" />
        <rect x="90" y="48" width="18" height="6" />
        <rect x="78" y="60" width="6" height="12" />
        <rect x="96" y="60" width="12" height="6" />
        <rect x="46" y="72" width="12" height="6" />
        <rect x="66" y="78" width="12" height="6" />
        <rect x="84" y="78" width="6" height="12" />
        <rect x="96" y="78" width="12" height="6" />
        <rect x="46" y="88" width="6" height="18" />
        <rect x="58" y="94" width="18" height="6" />
        <rect x="84" y="96" width="12" height="12" />
        <rect x="102" y="90" width="6" height="18" />
      </g>
    </svg>
  );
}

export default function CredentialModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  const fullName = `${STUDENT_PROFILE.lastNamePaternal} ${STUDENT_PROFILE.lastNameMaternal} ${STUDENT_PROFILE.firstName}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-[#15224B] via-[#1E3A8A] to-[#15224B] px-5 py-4 text-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar credencial"
            className="absolute right-3 top-3 rounded-full bg-white/15 p-1.5 text-white hover:bg-white/25"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="pr-8">
            <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200">
              TECNOLÓGICO NACIONAL DE MÉXICO
            </p>
            <p className="text-xs font-extrabold uppercase">
              Instituto Tecnológico de Morelia
            </p>
            <p className="text-[10px] font-semibold text-emerald-300">
              CREDENCIAL DIGITAL ESTUDIANTIL
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 text-center">
          <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-4 border-[#15224B] bg-slate-100 shadow-md">
            <StudentAvatarSvg className="h-full w-full" />
          </div>

          <h3 className="mt-3 text-sm font-extrabold uppercase text-[#15224B]">
            {fullName}
          </h3>
          <p className="text-xs font-bold text-[#2563EB]">
            No. Control: {STUDENT_PROFILE.controlNumber}
          </p>
          <p className="mt-1 text-[11px] font-semibold uppercase text-slate-600">
            {STUDENT_PROFILE.programName}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            CURP: {STUDENT_PROFILE.curp}
          </p>

          <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-3">
            <QrCodeSvg />
            <p className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Vigencia: AGOSTO - DICIEMBRE 2026
            </p>
          </div>

          <div className="mt-4 flex items-center justify-center">
            <InstitutionalBrandOval className="h-9 w-auto object-contain" />
          </div>
        </div>
      </div>
    </div>
  );
}
