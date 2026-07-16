import { Suspense } from "react";

// Affichage progressif avec priorité visuelle
export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Niveau 1 — s'affiche en premier */}
      <Suspense fallback={<HeaderSkeleton />}>
        <DashboardHeader />

        {/* Niveau 2 — s'affiche quand le niveau 1 est prêt */}
        <Suspense fallback={<StatsSkeleton />}>
          <Stats />

          {/* Niveau 3 — s'affiche en dernier */}
          <Suspense fallback={<ChartSkeleton />}>
            <DetailedChart />
          </Suspense>
        </Suspense>
      </Suspense>
    </div>
  );
}

// app/dashboard/page.tsx
// Opt-in au PPR pour cette page spécifiquement
export const experimental_ppr = true

import { Suspense } from 'react'
import StaticHeader from './_components/static-header'
import DynamicStats from './_components/dynamic-stats'

export function DDashboardPage() {
  return (
    <div>
      {/* Partie statique — rendue au build */}
      <StaticHeader />

      {/* Partie dynamique — streamée à chaque requête */}
      <Suspense fallback={<StatsSkeleton />}>
        <DynamicStats />
      </Suspense>
    </div>
  )
}