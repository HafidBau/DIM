'use client';

import { Sparkles } from 'lucide-react';
import SecondaryModuleView from '@/components/SecondaryModuleView';

export default function EventosPage() {
  return (
    <SecondaryModuleView
      title="Eventos y Diplomas"
      badge="Difusión y Cultura"
      description="Descarga tus constancias de participación en congresos, talleres, semanas académicas y eventos organizados por el ITM."
      emptyTitle="Sin diplomas disponibles por descargar"
      emptySubtitle="Cuando participes en eventos institucionales con registro SIM, tus constancias y diplomas aparecerán aquí."
      icon={<Sparkles className="h-7 w-7 text-[#7E22CE]" />}
    />
  );
}
