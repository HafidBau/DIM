'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  User,
  KeyRound,
  LogIn,
  UserPlus,
  Eye,
  EyeOff,
  AlertCircle,
  HelpCircle,
  X,
} from 'lucide-react';
import { useSim } from '@/context/SimContext';
import {
  InstitutionalBrandOval,
  PonyIcon,
  SimGearLogo,
} from '@/components/InstitutionalLogos';

export default function LoginPage() {
  const { isAuthenticated, isHydrated, login } = useSim();
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);

  useEffect(() => {
    if (isHydrated && isAuthenticated) {
      router.replace('/inicio');
    }
  }, [isHydrated, isAuthenticated, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const ok = login(username, password);
    if (ok) {
      router.replace('/inicio');
    } else {
      setError('Usuario o contraseña incorrectos');
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F1F5F9]">
      {/* Centered Card Wrapper */}
      <div className="flex flex-1 items-center justify-center px-3 py-6 sm:px-6">
        <div className="relative flex w-full max-w-[440px] flex-col overflow-hidden rounded-2xl bg-white shadow-xl md:min-h-[540px] md:max-w-5xl md:flex-row">
          {/* LEFT COLUMN (White) */}
          <div className="relative flex flex-1 flex-col justify-between pb-7 md:w-[54%] md:flex-none md:pb-10">
            {/* Top Header Row: Pointed Navy Ribbon + Institutional Oval */}
            <div className="flex items-start gap-3 pr-4 md:gap-5 md:pr-6">
              {/* Vertical Pointed Flag Ribbon */}
              <div className="sim-flag-ribbon flex w-[76px] shrink-0 flex-col items-center bg-gradient-to-b from-[#0F2C6E] to-[#15224B] pb-8 pt-10 text-white shadow-md md:w-[86px] md:pb-10 md:pt-20">
                <SimGearLogo className="h-14 w-14 text-white" />
              </div>

              {/* TecNM Double-Line Oval + ITM Shield */}
              <div className="flex flex-1 items-center justify-center pt-5 md:justify-start md:pt-8">
                <InstitutionalBrandOval />
              </div>
            </div>

            {/* Form Content */}
            <div className="px-6 pt-5 sm:px-8 md:px-10 md:pt-6">
              <h1 className="text-center text-xl font-bold tracking-wide text-indigo-700 md:text-[22px]">
                INICIAR SESIÓN
              </h1>

              {error && (
                <div
                  role="alert"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-semibold text-[#DC2626]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {/* Usuario */}
                <div>
                  <label
                    htmlFor="username"
                    className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8]"
                  >
                    <User className="h-4 w-4 fill-[#1D3587] text-[#1D3587]" />
                    <span>Usuario:</span>
                  </label>
                  <input
                    id="username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Ejemplo: 26120000"
                    required
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                {/* Contraseña */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8]"
                  >
                    <KeyRound className="h-4 w-4 text-[#1D3587]" />
                    <span>Contraseña:</span>
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Contraseña"
                      required
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      aria-label="Mostrar u ocultar contraseña"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Pill Submit Button */}
                <button
                  type="submit"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#1D3587] py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#15224B] active:scale-[0.99]"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Iniciar sesión</span>
                </button>
              </form>

              {/* Mobile-only Registro Section */}
              <div className="mt-6 border-t border-slate-200 pt-5 text-center md:hidden">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  REGISTRO
                </p>

                <div className="mt-3 flex flex-col items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setHelpOpen(true)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                  >
                    <UserPlus className="h-4 w-4" />
                    <span>Aspirantes</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setHelpOpen(true)}
                    className="rounded-full border-2 border-cyan-400 bg-cyan-50/40 px-5 py-1.5 text-xs font-bold tracking-wide text-cyan-800 transition hover:bg-cyan-100/60"
                  >
                    NI VIRTUAL EJ27
                  </button>
                </div>

                <div className="mt-5 rounded-xl bg-gradient-to-r from-[#15224B] via-[#1E3A8A] to-[#4338CA] px-4 py-3 text-white shadow-sm">
                  <p className="text-sm font-bold">Sistema Integral Modular (SIM)</p>
                  <p className="mt-0.5 text-[11px] italic text-blue-100">
                    Sistema realizado en colaboración con estudiantes del ITM
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setHelpOpen(true)}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>¿Necesitas ayuda? Click aquí</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (Desktop Diagonal Blue-Indigo Gradient) */}
          <div className="hidden md:flex md:w-[46%] md:flex-col md:items-center md:justify-center sim-login-diagonal px-10 pl-20 text-center text-white">
            <h2 className="text-xl font-bold tracking-wide text-white lg:text-2xl">
              Sistema Integral Modular (SIM)
            </h2>
            <p className="mt-3 text-sm italic text-blue-100/95">
              Sistema realizado en colaboración con estudiantes del ITM
            </p>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-3 text-center">
        <p className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#2563EB]">
          <span>© 2026</span>
          <span className="text-slate-300">|</span>
          <span className="font-semibold text-[#15224B]">
            Instituto Tecnológico de Morelia
          </span>
          <span className="text-slate-300">|</span>
          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline"
          >
            <PonyIcon className="h-3.5 w-3.5 text-[#15224B]" />
            <span>Créditos SIM</span>
          </button>
        </p>
      </footer>

      {/* Help Modal */}
      {helpOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => setHelpOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#15224B]">Ayuda de Acceso SIM</h2>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Ingresa con tu número de control institucional y contraseña asignada por el Instituto Tecnológico de Morelia.
            </p>
            <div className="mt-3 rounded-xl bg-blue-50 p-3 text-xs text-slate-700">
              <p className="font-semibold text-[#15224B]">Portal de demostración:</p>
              <p className="mt-1">
                Usuario: <code className="font-bold text-[#1D4ED8]">22120666</code>
              </p>
              <p>
                Contraseña: <code className="font-bold text-[#1D4ED8]">Luis123++88</code>
              </p>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="rounded-full bg-[#15224B] px-4 py-1.5 text-xs font-semibold text-white"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
