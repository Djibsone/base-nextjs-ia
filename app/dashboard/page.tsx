import { cookies } from "next/headers";
import { Suspense } from "react";
import QuickStats from "./_components/quick-stats";
import RecentProjects from "./_components/recent-projects";
import Notifications from "./_components/notifications";

// Force Dynamic — cookies() le déclencherait automatiquement
// mais on le rend explicite pour la lisibilité
export const dynamic = "force-dynamic";

/* LES QUATRES VALEURS POSSIBLES
export const dynamic = "auto"; // défaut — Next.js décide seul
export const dynamic = "force-dynamic"; // toujours Dynamic, jamais de cache
export const dynamic = "force-static"; // toujours Static, ignore les signaux
export const dynamic = "error"; // crash si un signal Dynamic est détecté
*/

// Skeletons définis ici — utilisés comme fallback Suspense
function QuickStatsSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-24 bg-gray-200 rounded-lg animate-pulse" />
      ))}
    </div>
  );
}

function RecentProjectsSkeleton() {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((i) => (
        <div key={i} className="h-20 bg-gray-200 rounded-lg animate-pulse" />
      ))}
    </div>
  );
}

function NotificationsSkeleton() {
  return <div className="h-64 bg-gray-200 rounded-lg animate-pulse" />;
}

export default async function DashboardPage() {
  // cookies() est lu immédiatement — pas de délai artificiel ici
  // Les données lentes sont dans les sous-composants streamés
  const cookieStore = await cookies();
  const session = cookieStore.get("session");
  const username = session?.value ?? "Visiteur";

  // ✅ Pas de getData() ici — le header s'affiche IMMÉDIATEMENT
  // Les trois sections streamées arrivent ensuite progressivement

  return (
    <div className="p-8 space-y-8">
      {/* Header — affiché immédiatement, pas de fetch ici */}
      <div className="border-b pb-4">
        <h1 className="text-2xl font-bold text-gray-900">
          Bonjour, {username}
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          {session ? "Session active" : "Aucune session — mode visiteur"}
        </p>
      </div>

      {/* Section 1 — rapide (500ms) */}
      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          Statistiques
        </h2>
        <Suspense fallback={<QuickStatsSkeleton />}>
          <QuickStats />
        </Suspense>
      </section>

      {/* Section 2 — moyenne (1500ms) */}
      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          Projets récents
        </h2>
        <Suspense fallback={<RecentProjectsSkeleton />}>
          <RecentProjects />
        </Suspense>
      </section>

      {/* Section 3 — lente (3000ms) */}
      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          Notifications
        </h2>
        <Suspense fallback={<NotificationsSkeleton />}>
          <Notifications />
        </Suspense>
      </section>
    </div>
  );
}
