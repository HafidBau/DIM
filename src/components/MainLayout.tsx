'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Menu,
  Headphones,
  Mail,
  Bell,
  User,
  X,
  Search,
  LogOut,
  Home,
  BookOpen,
  CalendarClock,
  UserRound,
  Award,
  FileBadge,
  GraduationCap,
  ClipboardCheck,
  Sparkles,
  HeartHandshake,
  CreditCard,
  ClockAlert,
  RefreshCw,
  Briefcase,
  HandHeart,
  FileText,
  ScrollText,
  Sun,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { useSim } from '@/context/SimContext';
import { NAV_MENU_ITEMS } from '@/data/seed';
import {
  InstitutionalBrandOval,
  ItmWatermark,
  NavbarGeometricBg,
  PonyIcon,
  SimGearLogo,
} from '@/components/InstitutionalLogos';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  'book-open': BookOpen,
  'calendar-clock': CalendarClock,
  'user-round': UserRound,
  award: Award,
  'file-badge': FileBadge,
  'graduation-cap': GraduationCap,
  'clipboard-check': ClipboardCheck,
  sparkles: Sparkles,
  'heart-handshake': HeartHandshake,
  'credit-card': CreditCard,
  'clock-alert': ClockAlert,
  'refresh-cw': RefreshCw,
  briefcase: Briefcase,
  'hand-heart': HandHeart,
  'file-text': FileText,
  'scroll-text': ScrollText,
  sun: Sun,
};

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isHydrated, logout, toast, dismissToast } = useSim();
  const pathname = usePathname();
  const router = useRouter();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuSearch, setMenuSearch] = useState('');
  const [supportOpen, setSupportOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    if (isHydrated && !isAuthenticated) {
      router.replace('/login');
    }
  }, [isHydrated, isAuthenticated, router]);

  useEffect(() => {
    setDrawerOpen(false);
    setNotifOpen(false);
  }, [pathname]);

  const filteredMenu = useMemo(() => {
    const q = menuSearch.trim().toLowerCase();
    if (!q) return NAV_MENU_ITEMS;
    return NAV_MENU_ITEMS.filter((item) => item.label.toLowerCase().includes(q));
  }, [menuSearch]);

  const handleLogout = () => {
    setDrawerOpen(false);
    logout();
    router.replace('/login');
  };

  if (!isHydrated || !isAuthenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#D5DCE6] gap-3">
        <SimGearLogo className="w-14 h-14 text-[#15224B] animate-pulse" />
        <p className="text-sm font-medium text-[#15224B]">Verificando sesión...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#D5DCE6]">
      {/* Top Navbar */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200/80 bg-white shadow-sm">
        <div className="relative mx-auto flex h-16 max-w-[1440px] items-center justify-between overflow-hidden px-3 sm:px-5">
          <NavbarGeometricBg />

          {/* Left: Hamburger + Menú + Institutional Logos (Desktop) */}
          <div className="relative z-10 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="flex flex-col items-center justify-center rounded-xl px-2 py-1 text-[#2563EB] transition hover:bg-blue-50 active:scale-95"
              aria-label="Abrir menú de navegación"
            >
              <Menu className="h-6 w-6 stroke-[2.4]" />
              <span className="mt-0.5 text-[10px] font-semibold leading-none tracking-wide">
                Menú
              </span>
            </button>

            <Link href="/inicio" className="hidden sm:inline-flex items-center">
              <InstitutionalBrandOval compact />
            </Link>
          </div>

          {/* Right: 4 circular icon buttons with vertical dividers */}
          <div className="relative z-10 flex items-center">
            {/* 1. Soporte / Mesa de ayuda */}
            <div className="border-r border-slate-300 pr-2.5 sm:pr-3">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen(false);
                  setSupportOpen(true);
                }}
                title="Mesa de ayuda / Soporte"
                aria-label="Mesa de ayuda"
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#6366F1] bg-white text-[#6366F1] shadow-xs transition hover:bg-indigo-50 active:scale-95"
              >
                <Headphones className="h-5 w-5" />
              </button>
            </div>

            {/* 2. Mensajes / Buzón */}
            <div className="border-r border-slate-300 px-2.5 sm:px-3">
              <Link
                href="/mensajes"
                title="Mensajes / Buzón"
                aria-label="Mensajes"
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#9333EA] shadow-xs transition active:scale-95 ${
                  pathname === '/mensajes'
                    ? 'bg-[#9333EA] text-white'
                    : 'bg-white text-[#9333EA] hover:bg-purple-50'
                }`}
              >
                <Mail className="h-5 w-5" />
              </Link>
            </div>

            {/* 3. Notificaciones */}
            <div className="relative border-r border-slate-300 px-2.5 sm:px-3">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                title="Notificaciones"
                aria-label="Notificaciones"
                className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-slate-400 bg-white text-slate-700 shadow-xs transition hover:bg-slate-100 active:scale-95"
              >
                <Bell className="h-5 w-5 fill-slate-700" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white" />
              </button>
            </div>

            {/* 4. Perfil / Credencial */}
            <div className="pl-2.5 sm:pl-3">
              <Link
                href="/credencial"
                title="Credencial y Perfil rápido"
                aria-label="Credencial y Perfil"
                className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#15224B] shadow-xs transition active:scale-95 ${
                  pathname === '/credencial'
                    ? 'bg-[#15224B] text-white'
                    : 'bg-[#15224B] text-white hover:bg-[#1E3168]'
                }`}
              >
                <User className="h-5 w-5 fill-white" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Notifications Popover */}
      {notifOpen && (
        <div className="no-print fixed inset-0 z-40" onClick={() => setNotifOpen(false)}>
          <div
            className="mx-auto mt-16 flex max-w-5xl justify-end px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
              <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-sm font-bold text-[#15224B]">Notificaciones</span>
                <button
                  type="button"
                  onClick={() => setNotifOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-2.5 text-xs">
                <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-2.5">
                  <p className="font-semibold text-[#15224B]">
                    Firma de Conformidad Habilitada
                  </p>
                  <p className="mt-0.5 text-slate-600">
                    Ya puedes revisar tus calificaciones finales del periodo AGOSTO - DICIEMBRE / 2026 en Carga Académica.
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-2.5">
                  <p className="font-semibold text-emerald-800">
                    Servicio Social en Curso
                  </p>
                  <p className="mt-0.5 text-slate-600">
                    Plaza externa 1419/2026 activa en Fiscalía General Del Estado De Michoacán.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Support Modal */}
      {supportOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
          onClick={() => setSupportOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#15224B]">
                <Headphones className="h-5 w-5 text-[#6366F1]" />
                <h3 className="text-base font-bold">Mesa de Ayuda — SIM ITM</h3>
              </div>
              <button
                type="button"
                onClick={() => setSupportOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm text-slate-600">
              Si presentas inconvenientes con tu carga académica, acceso institucional o trámites escolares, comunícate con el Centro de Cómputo o Servicios Escolares del ITM:
            </p>
            <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
              <p>
                <span className="font-semibold text-[#15224B]">Correo de soporte:</span>{' '}
                soporte.sim@morelia.tecnm.mx
              </p>
              <p>
                <span className="font-semibold text-[#15224B]">Horario de atención:</span>{' '}
                Lunes a Viernes de 08:00 a 16:00 hrs
              </p>
              <p>
                <span className="font-semibold text-[#15224B]">Edificio:</span>{' '}
                Centro de Cómputo, Campus I — Instituto Tecnológico de Morelia
              </p>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setSupportOpen(false)}
                className="rounded-full bg-[#15224B] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#1E3168]"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar Drawer */}
      {drawerOpen && (
        <div className="no-print fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/55 transition-opacity"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Panel */}
          <aside className="relative z-10 flex h-full w-[82%] max-w-[320px] flex-col bg-white shadow-2xl">
            {/* Watermark */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-10">
              <ItmWatermark className="h-64 w-64" />
            </div>

            {/* Search bar + Blue X button */}
            <div className="relative z-10 flex items-center gap-2 border-b border-slate-200 p-3">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={menuSearch}
                  onChange={(e) => setMenuSearch(e.target.value)}
                  placeholder="Buscar menú"
                  className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (menuSearch) {
                    setMenuSearch('');
                  } else {
                    setDrawerOpen(false);
                  }
                }}
                aria-label="Cerrar menú"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-white shadow-sm transition hover:bg-blue-800 active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Menu List */}
            <nav className="relative z-10 flex-1 overflow-y-auto px-2.5 py-2">
              {filteredMenu.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-500">
                  No se encontraron opciones para &ldquo;{menuSearch}&rdquo;
                </p>
              ) : (
                <ul className="space-y-1">
                  {filteredMenu.map((item) => {
                    const Icon = ICON_MAP[item.icon] || Home;
                    const isActive =
                      pathname === item.href ||
                      (item.href !== '/inicio' && pathname.startsWith(item.href));

                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                            isActive
                              ? 'bg-[#15224B] text-white shadow-sm'
                              : 'text-slate-700 hover:bg-slate-100/90'
                          }`}
                        >
                          <Icon
                            className={`h-5 w-5 shrink-0 ${
                              isActive ? 'text-white' : 'text-[#00B87C]'
                            }`}
                          />
                          <span className="truncate">{item.label}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </nav>

            {/* Bottom Divider & Logout */}
            <div className="relative z-10 border-t border-slate-200 bg-white/95 p-3">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-red-50 hover:text-red-700"
              >
                <LogOut className="h-5 w-5 text-[#DC2626]" />
                <span>Salir</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1380px] flex-1 px-3 py-5 sm:px-6 sm:py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="no-print mt-auto border-t border-slate-200/80 bg-white py-3 text-center">
        <p className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#2563EB]">
          <span>© 2026</span>
          <span className="text-slate-300">|</span>
          <span className="font-semibold text-[#15224B]">
            Instituto Tecnológico de Morelia
          </span>
          <span className="text-slate-300">|</span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8]">
            <PonyIcon className="h-3.5 w-3.5 text-[#15224B]" />
            Créditos SIM
          </span>
        </p>
      </footer>

      {/* Global Toast */}
      {toast && (
        <div
          role="status"
          onClick={dismissToast}
          className={`animate-toast no-print fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 cursor-pointer items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-xl ${
            toast.variant === 'error'
              ? 'bg-red-700'
              : toast.variant === 'info'
                ? 'bg-[#15224B]'
                : 'bg-[#14532D]'
          }`}
        >
          {toast.variant === 'info' ? (
            <Info className="h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
          )}
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
