'use client';

import { CreditCard } from 'lucide-react';
import SecondaryModuleView from '@/components/SecondaryModuleView';

export default function PagosPage() {
  return (
    <SecondaryModuleView
      title="Pagos y Referencias"
      badge="Recursos Financieros"
      description="Genera referencias bancarias para reinscripción, constancias, exámenes especiales y trámites escolares, y consulta tu historial de recibos."
      emptyTitle="No tienes adeudos pendientes"
      emptySubtitle="Tu estatus financiero del periodo AGOSTO - DICIEMBRE / 2026 se encuentra al corriente."
      icon={<CreditCard className="h-7 w-7 text-[#15803D]" />}
    />
  );
}
