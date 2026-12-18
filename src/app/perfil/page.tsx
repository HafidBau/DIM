'use client';

import React, { useState } from 'react';
import {
  User,
  GraduationCap,
  HeartPulse,
  Users,
  Palette,
  PhoneCall,
  Wallet,
  IdCard,
  BookOpen,
  Award,
  TrendingUp,
  Stethoscope,
  CalendarCheck,
  Star,
  MapPin,
  Home,
} from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import StudentAcademicShell from '@/components/StudentAcademicShell';
import { STUDENT_EXTENDED_PROFILE, STUDENT_PROFILE } from '@/data/seed';

const TABS = [
  { id: 'all', label: 'Expediente Completo', icon: User },
  { id: 'academic', label: 'Académico', icon: GraduationCap },
  { id: 'general', label: 'Datos Generales', icon: MapPin },
  { id: 'family', label: 'Padres / Tutor', icon: Users },
  { id: 'health', label: 'Salud', icon: HeartPulse },
  { id: 'culture', label: 'Cultura y Emergencia', icon: Palette },
  { id: 'socio', label: 'Socioeconómico', icon: Wallet },
] as const;

type TabId = (typeof TABS)[number]['id'];

interface PastelCardProps {
  title: string;
  gradientClass: string;
  watermark: React.ReactNode;
  children: React.ReactNode;
}

function PastelCard({ title, gradientClass, watermark, children }: PastelCardProps) {
  return (
    <article
      className={`relative overflow-hidden rounded-2xl border border-white/80 p-4 shadow-sm sm:p-5 ${gradientClass}`}
    >
      {/* Right Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 bottom-1 opacity-[0.14] text-[#15224B]"
      >
        {watermark}
      </div>

      <div className="relative z-10">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#15224B]">
          {title}
        </h3>
        <div className="mt-2.5 space-y-1.5 text-xs text-slate-700 sm:text-sm">
          {children}
        </div>
      </div>
    </article>
  );
}

function FieldRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <span className="text-xs font-medium text-[#2563EB]">{label}:</span>
      <span className="font-semibold uppercase text-slate-800 sm:text-right">
        {value}
      </span>
    </div>
  );
}

export default function PerfilPage() {
  const [activeTab, setActiveTab] = useState<TabId>('all');

  const show = (tab: TabId) => activeTab === 'all' || activeTab === tab;

  return (
    <MainLayout>
      <StudentAcademicShell active="datos">
        <div className="space-y-4">
        {/* 7 Icon-Only Tabs Bar in #15224B */}
        <nav
          aria-label="Secciones del perfil"
          className="grid grid-cols-7 gap-1 rounded-2xl bg-[#15224B] p-1.5 shadow-sm"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                title={tab.label}
                aria-label={tab.label}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center rounded-xl py-2.5 transition ${
                  isActive
                    ? 'bg-white text-[#15224B] shadow-sm'
                    : 'text-blue-100/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5" />
              </button>
            );
          })}
        </nav>

        {/* NotebookCard: Personal Info */}
        {show('all') && (
          <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {/* Spiral binding notches at top */}
            <div className="flex justify-around border-b border-slate-200 bg-slate-50 px-4 py-2">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className="h-3 w-3 rounded-full border-2 border-slate-300 bg-[#D5DCE6] shadow-inner"
                />
              ))}
            </div>

            {/* Ruled paper body with red vertical margin */}
            <div className="notebook-paper relative px-5 py-5 pl-12 sm:pl-14">
              {/* Red margin line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-8 top-0 w-[2px] bg-red-300/85 sm:left-10"
              />

              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-3 sm:gap-3">
                  <div>
                    <span className="block text-[11px] font-medium text-[#2563EB]">
                      Apellido Paterno
                    </span>
                    <span className="font-bold uppercase text-[#15224B]">
                      {STUDENT_PROFILE.lastNamePaternal}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-[#2563EB]">
                      Apellido Materno
                    </span>
                    <span className="font-bold uppercase text-[#15224B]">
                      {STUDENT_PROFILE.lastNameMaternal}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-[#2563EB]">
                      Nombre(s)
                    </span>
                    <span className="font-bold uppercase text-[#15224B]">
                      {STUDENT_PROFILE.firstName}
                    </span>
                  </div>
                </div>

                <div className="pt-1">
                  <span className="block text-[11px] font-medium text-[#2563EB]">
                    CURP
                  </span>
                  <span className="font-bold tracking-wide text-slate-800">
                    {STUDENT_PROFILE.curp}
                  </span>
                </div>

                <div className="pt-1">
                  <span className="block text-[11px] font-medium text-[#2563EB]">
                    Lugar y Fecha de Nacimiento
                  </span>
                  <span className="font-semibold uppercase text-slate-800">
                    {STUDENT_PROFILE.birthState} - {STUDENT_PROFILE.birthDate}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                  <div>
                    <span className="block text-[11px] font-medium text-[#2563EB]">
                      Correo Personal
                    </span>
                    <span className="font-semibold text-slate-800 break-all">
                      {STUDENT_PROFILE.personalEmail}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-[#2563EB]">
                      Correo Institucional
                    </span>
                    <span className="font-semibold text-slate-800 break-all">
                      {STUDENT_PROFILE.institutionalEmail}
                    </span>
                  </div>
                </div>

                <div className="pt-1">
                  <span className="block text-[11px] font-medium text-[#2563EB]">
                    Teléfono
                  </span>
                  <span className="font-semibold text-slate-800">
                    {STUDENT_PROFILE.phone}
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Pastel Gradient Cards Stack */}
        <div className="space-y-3.5">
          {show('academic') && (
            <>
              <PastelCard
                title="Matrícula"
                gradientClass="grad-cyan"
                watermark={<IdCard className="h-20 w-20" />}
              >
                <FieldRow label="Número de control" value={STUDENT_PROFILE.controlNumber} />
                <FieldRow label="Semestre actual" value={STUDENT_PROFILE.semester} />
                <FieldRow label="Estatus" value={STUDENT_PROFILE.status} />
                <FieldRow label="Modalidad" value={STUDENT_PROFILE.modality} />
              </PastelCard>

              <PastelCard
                title="Programa"
                gradientClass="grad-peach"
                watermark={<BookOpen className="h-20 w-20" />}
              >
                <FieldRow label="Carrera" value={STUDENT_PROFILE.programName} />
                <FieldRow label="Clave" value={STUDENT_PROFILE.programCode} />
                <FieldRow label="Plan" value={STUDENT_PROFILE.planYear} />
              </PastelCard>

              <PastelCard
                title="Créditos"
                gradientClass="grad-lavender"
                watermark={<Award className="h-20 w-20" />}
              >
                <FieldRow label="Créditos aprobados" value={STUDENT_PROFILE.approvedCredits} />
                <FieldRow label="Créditos cursados" value={STUDENT_PROFILE.attemptedCredits} />
                <FieldRow label="Créditos cargados" value={STUDENT_PROFILE.loadedCredits} />
                <FieldRow label="Total del programa" value={STUDENT_PROFILE.totalProgramCredits} />
              </PastelCard>

              <PastelCard
                title="Promedio"
                gradientClass="grad-pink"
                watermark={<TrendingUp className="h-20 w-20" />}
              >
                <FieldRow
                  label="Promedio certificado"
                  value={STUDENT_PROFILE.certifiedAverage.toFixed(2)}
                />
                <FieldRow
                  label="Promedio aritmético"
                  value={STUDENT_PROFILE.arithmeticAverage.toFixed(2)}
                />
                <FieldRow
                  label="Último periodo"
                  value={STUDENT_PROFILE.lastPeriodAverage.toFixed(2)}
                />
              </PastelCard>

              <PastelCard
                title="Ingreso"
                gradientClass="grad-lilac"
                watermark={<CalendarCheck className="h-20 w-20" />}
              >
                <FieldRow label="Periodo de ingreso" value={STUDENT_PROFILE.admissionPeriod} />
                <FieldRow label="Tipo de ingreso" value={STUDENT_PROFILE.admissionType} />
              </PastelCard>

              <PastelCard
                title="Especialidad"
                gradientClass="grad-cream"
                watermark={<Star className="h-20 w-20" />}
              >
                <FieldRow label="Clave" value={STUDENT_PROFILE.specialtyCode} />
                <FieldRow label="Nombre" value={STUDENT_PROFILE.specialtyName} />
              </PastelCard>
            </>
          )}

          {show('health') && (
            <>
              <PastelCard
                title="Servicio Médico"
                gradientClass="grad-lime"
                watermark={<Stethoscope className="h-20 w-20" />}
              >
                <FieldRow label="Institución" value={STUDENT_PROFILE.imssService} />
                <FieldRow label="Unidad médica" value={STUDENT_PROFILE.imssUnit} />
                <FieldRow label="Número de seguro" value={STUDENT_PROFILE.imssKey} />
              </PastelCard>

              <PastelCard
                title="Salud"
                gradientClass="grad-lime"
                watermark={<HeartPulse className="h-20 w-20" />}
              >
                <FieldRow
                  label="Tipo de sangre"
                  value={STUDENT_EXTENDED_PROFILE.salud.tipoSangre}
                />
                <FieldRow
                  label="Alergias"
                  value={STUDENT_EXTENDED_PROFILE.salud.alergias}
                />
                <FieldRow
                  label="Enfermedades crónicas"
                  value={STUDENT_EXTENDED_PROFILE.salud.enfermedadesCronicas}
                />
                <FieldRow
                  label="Discapacidad"
                  value={STUDENT_EXTENDED_PROFILE.salud.discapacidad}
                />
              </PastelCard>
            </>
          )}

          {show('general') && (
            <PastelCard
              title="Datos Generales"
              gradientClass="grad-cream"
              watermark={<MapPin className="h-20 w-20" />}
            >
              <FieldRow
                label="Nacionalidad"
                value={STUDENT_EXTENDED_PROFILE.datosGenerales.nacionalidad}
              />
              <FieldRow
                label="Estado civil"
                value={STUDENT_EXTENDED_PROFILE.datosGenerales.estadoCivil}
              />
              <FieldRow
                label="Domicilio"
                value={STUDENT_EXTENDED_PROFILE.datosGenerales.domicilio}
              />
              <FieldRow
                label="Municipio / Estado"
                value={`${STUDENT_EXTENDED_PROFILE.datosGenerales.municipio}, ${STUDENT_EXTENDED_PROFILE.datosGenerales.estado}`}
              />
              <FieldRow
                label="Escuela de procedencia"
                value={STUDENT_EXTENDED_PROFILE.datosGenerales.escuelaProcedencia}
              />
            </PastelCard>
          )}

          {show('family') && (
            <>
              <PastelCard
                title="Datos de Padres / Tutor"
                gradientClass="grad-cream"
                watermark={<Users className="h-20 w-20" />}
              >
                <FieldRow
                  label="Padre"
                  value={STUDENT_EXTENDED_PROFILE.padresTutor.nombrePadre}
                />
                <FieldRow
                  label="Madre"
                  value={STUDENT_EXTENDED_PROFILE.padresTutor.nombreMadre}
                />
                <FieldRow
                  label="Tutor legal"
                  value={STUDENT_EXTENDED_PROFILE.padresTutor.tutorLegal}
                />
                <FieldRow
                  label="Teléfono tutor"
                  value={STUDENT_EXTENDED_PROFILE.padresTutor.telefonoTutor}
                />
              </PastelCard>

              <PastelCard
                title="Información Familiar"
                gradientClass="grad-peach"
                watermark={<Home className="h-20 w-20" />}
              >
                <FieldRow
                  label="Integrantes del hogar"
                  value={STUDENT_EXTENDED_PROFILE.informacionFamiliar.integrantesHogar}
                />
                <FieldRow
                  label="Vive con"
                  value={STUDENT_EXTENDED_PROFILE.informacionFamiliar.viveCon}
                />
                <FieldRow
                  label="Dependientes económicos"
                  value={STUDENT_EXTENDED_PROFILE.informacionFamiliar.dependientesEconomicos}
                />
              </PastelCard>
            </>
          )}

          {show('culture') && (
            <>
              <PastelCard
                title="Cultura"
                gradientClass="grad-lilac"
                watermark={<Palette className="h-20 w-20" />}
              >
                <FieldRow
                  label="Lengua indígena"
                  value={STUDENT_EXTENDED_PROFILE.cultura.lenguaIndigena}
                />
                <FieldRow
                  label="Actividad deportiva"
                  value={STUDENT_EXTENDED_PROFILE.cultura.actividadDeportiva}
                />
                <FieldRow
                  label="Actividad cultural"
                  value={STUDENT_EXTENDED_PROFILE.cultura.actividadCultural}
                />
                <FieldRow
                  label="Nivel de inglés"
                  value={STUDENT_EXTENDED_PROFILE.cultura.nivelIngles}
                />
              </PastelCard>

              <PastelCard
                title="Emergencia"
                gradientClass="grad-salmon"
                watermark={<PhoneCall className="h-20 w-20" />}
              >
                <FieldRow
                  label="Contacto"
                  value={STUDENT_EXTENDED_PROFILE.emergencia.contacto}
                />
                <FieldRow
                  label="Parentesco"
                  value={STUDENT_EXTENDED_PROFILE.emergencia.parentesco}
                />
                <FieldRow
                  label="Teléfono"
                  value={STUDENT_EXTENDED_PROFILE.emergencia.telefono}
                />
                <FieldRow
                  label="Teléfono alterno"
                  value={STUDENT_EXTENDED_PROFILE.emergencia.telefonoAlterno}
                />
              </PastelCard>
            </>
          )}

          {show('socio') && (
            <PastelCard
              title="Socioeconómicos"
              gradientClass="grad-lavender"
              watermark={<Wallet className="h-20 w-20" />}
            >
              <FieldRow
                label="Vivienda"
                value={STUDENT_EXTENDED_PROFILE.socioeconomicos.vivienda}
              />
              <FieldRow
                label="Transporte"
                value={STUDENT_EXTENDED_PROFILE.socioeconomicos.transporte}
              />
              <FieldRow
                label="Trabaja actualmente"
                value={STUDENT_EXTENDED_PROFILE.socioeconomicos.trabajaActualmente}
              />
              <FieldRow
                label="Beca activa"
                value={STUDENT_EXTENDED_PROFILE.socioeconomicos.becaActiva}
              />
              <FieldRow
                label="Internet en casa"
                value={STUDENT_EXTENDED_PROFILE.socioeconomicos.internetEnCasa}
              />
            </PastelCard>
          )}
        </div>
      </div>
      </StudentAcademicShell>
    </MainLayout>
  );
}
