'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSim } from '@/context/SimContext';
import { SimGearLogo } from '@/components/InstitutionalLogos';

export default function RootRedirectPage() {
  const { isAuthenticated, isHydrated } = useSim();
  const router = useRouter();

  useEffect(() => {
    if (!isHydrated) return;
    if (isAuthenticated) {
      router.replace('/inicio');
    } else {
      router.replace('/login');
    }
  }, [isAuthenticated, isHydrated, router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#D5DCE6] gap-3">
      <SimGearLogo className="w-16 h-16 text-[#15224B] animate-pulse" />
      <p className="text-sm font-semibold text-[#15224B]">Cargando SIM...</p>
    </div>
  );
}
