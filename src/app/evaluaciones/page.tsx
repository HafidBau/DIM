'use client';

import { ClipboardCheck } from 'lucide-react';
import SecondaryModuleView from '@/components/SecondaryModuleView';

export default function EvaluacionesPage() {
  return (
    <SecondaryModuleView
      title="Evaluaciones y Encuestas"
      badge="Evaluación Docente"
      description="Consulta las encuestas de evaluación docente y encuestas institucionales activas para el semestre en curso."
      emptyTitle="Todas tus evaluaciones están completas"
      emptySubtitle="No tienes evaluaciones docentes ni encuestas institucionales pendientes en este momento."
      icon={<ClipboardCheck className="h-7 w-7 text-[#00B87C]" />}
    />
  );
}
