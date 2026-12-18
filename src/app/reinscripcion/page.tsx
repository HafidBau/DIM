'use client';

import { RefreshCw } from 'lucide-react';
import SecondaryModuleView from '@/components/SecondaryModuleView';

export default function ReinscripcionPage() {
  return (
    <SecondaryModuleView
      title="Reinscripción"
      badge="Selección de Materias"
      description="Consulta tu fecha y hora asignada para selección de carga académica, pago de reinscripción y validación de horario."
      emptyTitle="Periodo de reinscripción cerrado"
      emptySubtitle="Tu reinscripción para el periodo AGOSTO - DICIEMBRE / 2026 ya fue completada (29 créditos cargados)."
      icon={<RefreshCw className="h-7 w-7 text-[#2563EB]" />}
    />
  );
}
