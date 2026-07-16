// app/dashboard/page.tsx — utilise les mêmes données taggées
import { getCachedProjects, getLiveStats } from "@/lib/data/projects";

export default async function DashboardPage() {
  // Données en cache — même tag 'projects'
  // revalidateTag('projects') invalide les deux pages simultanément
  const projects = await getCachedProjects();

  // Données live — jamais en cache
  const stats = await getLiveStats();

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Stats live — toujours fraîches */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-600">Total projets</p>
          <p className="text-3xl font-bold text-blue-800">{stats.total}</p>
        </div>
        <div className="p-4 bg-green-50 rounded-lg">
          <p className="text-sm text-green-600">Projets actifs</p>
          <p className="text-3xl font-bold text-green-800">{stats.active}</p>
        </div>
        <div className="p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">Mis à jour</p>
          <p className="text-sm font-medium text-gray-800">
            {new Date(stats.lastUpdated).toLocaleTimeString("fr-FR")}
          </p>
        </div>
      </div>

      {/* Projets récents — depuis le cache */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Projets récents</h2>
        <ul className="space-y-2">
          {projects.slice(0, 3).map((project) => (
            <li
              key={project.id}
              className="text-sm text-gray-700 p-2 bg-white border rounded"
            >
              {project.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
