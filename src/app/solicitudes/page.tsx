'use client';

import { FileText } from 'lucide-react';
import SecondaryModuleView from '@/components/SecondaryModuleView';

export default function SolicitudesPage() {
  return (
    <SecondaryModuleView
      title="Solicitudes Académicas"
      badge="Comité Académico"
      description="Da seguimiento a tus solicitudes ante Comité Académico, bajas parciales, cambios de carrera o constancias de estudios."
      emptyTitle="No hay solicitudes activas"
      emptySubtitle="No cuentas con trámites o solicitudes en proceso durante el periodo actual."
      icon={<FileText className="h-7 w-7 text-[#2563EB]" />}
    />
  );
}
