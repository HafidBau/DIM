'use client';

import { Sun } from 'lucide-react';
import SecondaryModuleView from '@/components/SecondaryModuleView';

export default function VeranoPage() {
  return (
    <SecondaryModuleView
      title="Cursos de Verano"
      badge="Periodo Intersemestral"
      description="Consulta la oferta de asignaturas de verano, pre-registros y grupos abiertos por departamento académico."
      emptyTitle="Convocatoria de verano no activa"
      emptySubtitle="El periodo de registro para cursos de verano se habilita al finalizar el semestre Enero - Junio."
      icon={<Sun className="h-7 w-7 text-[#D97706]" />}
    />
  );
}
