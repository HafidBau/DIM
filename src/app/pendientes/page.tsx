'use client';

import { ClockAlert } from 'lucide-react';
import SecondaryModuleView from '@/components/SecondaryModuleView';

export default function PendientesPage() {
  return (
    <SecondaryModuleView
      title="Pendientes de Inscripción"
      badge="Servicios Escolares"
      description="Revisa si cuentas con documentos pendientes de entrega en tu expediente físico o validaciones administrativas para tu inscripción."
      emptyTitle="Sin pendientes de inscripción"
      emptySubtitle="Tu expediente documental se encuentra completo y validado por el Departamento de Servicios Escolares."
      icon={<ClockAlert className="h-7 w-7 text-[#00B87C]" />}
    />
  );
}
