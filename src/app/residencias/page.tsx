'use client';

import { Briefcase } from 'lucide-react';
import SecondaryModuleView from '@/components/SecondaryModuleView';

export default function ResidenciasPage() {
  return (
    <SecondaryModuleView
      title="Residencias Profesionales"
      badge="División de Estudios Profesionales"
      description="Para iniciar el trámite de Residencias Profesionales se requiere contar con al menos el 80% de créditos aprobados, Servicio Social liberado y actividades complementarias concluidas."
      emptyTitle="Trámite aún no iniciado"
      emptySubtitle="Tu avance actual es de 79.6% (207 / 260 créditos). Al acreditar el periodo actual podrás registrar tu anteproyecto."
      icon={<Briefcase className="h-7 w-7 text-[#D97706]" />}
    />
  );
}
