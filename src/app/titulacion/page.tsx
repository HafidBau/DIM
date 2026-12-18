'use client';

import { ScrollText } from 'lucide-react';
import SecondaryModuleView from '@/components/SecondaryModuleView';

export default function TitulacionPage() {
  return (
    <SecondaryModuleView
      title="Titulación Integral"
      badge="Coordinación de Titulación"
      description="Consulta los requisitos y modalidades de Titulación Integral (Informe Técnico de Residencia, Tesis, Proyecto de Innovación, EGEL) al concluir el 100% de tus créditos."
      emptyTitle="Módulo disponible al egresar"
      emptySubtitle="Podrás iniciar tu proceso de titulación una vez cubierto el 100% de créditos del plan ISIC-2010-224 y liberado el idioma inglés."
      icon={<ScrollText className="h-7 w-7 text-[#7E22CE]" />}
    />
  );
}
