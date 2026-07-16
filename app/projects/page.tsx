// app/projects/page.tsx
import { getCachedProjects } from "@/lib/data/projects";
import Link from "next/link";

export default async function ProjectsPage() {
  // Données mises en cache — instantané après le premier chargement
  const projects = await getCachedProjects();

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Projets</h1>
        <Link
          href="/projects/new"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Nouveau projet
        </Link>
      </div>

      <ul className="space-y-3">
        {projects.map((project) => (
          <li
            key={project.id}
            className="p-4 bg-white border border-gray-200 rounded-lg flex justify-between items-center"
          >
            <div>
              <p className="font-medium">{project.name}</p>
              <p className="text-xs text-gray-400 mt-1">
                Mis à jour le {project.updatedAt}
              </p>
            </div>
            <span className="text-sm text-gray-500">{project.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
