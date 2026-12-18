'use client';

import { HeartHandshake } from 'lucide-react';
import SecondaryModuleView from '@/components/SecondaryModuleView';

export default function NecesidadesPage() {
  return (
    <SecondaryModuleView
      title="Necesidades Especiales"
      badge="Inclusión Educativa"
      description="Espacio confidencial para solicitar apoyos académicos, accesibilidad o acompañamiento psicoeducativo dentro del Instituto Tecnológico de Morelia."
      emptyTitle="Sin solicitudes registradas"
      emptySubtitle="Si requieres algún apoyo específico, puedes acudir al Departamento de Desarrollo Académico o registrar tu solicitud en ventanilla."
      icon={<HeartHandshake className="h-7 w-7 text-[#2563EB]" />}
    />
  );
}
