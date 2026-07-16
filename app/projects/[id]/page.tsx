import { getCachedProject } from "@/lib/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getCachedProject(Number(id));

  // Si le projet n'existe pas → page 404
  if (!project) notFound();

  return (
    <div className="max-w-2xl mx-auto p-8">
      <Link
        href="/projects"
        className="text-sm text-blue-600 hover:underline mb-6 block"
      >
        ← Retour aux projets
      </Link>

      <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
          <span
            className={`text-xs px-2 py-1 rounded-full font-medium ${
              project.status === "active"
                ? "bg-green-100 text-green-700"
                : project.status === "paused"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-gray-100 text-gray-600"
            }`}
          >
            {project.status}
          </span>
        </div>

        <p className="text-sm text-gray-500">
          Mis à jour le {project.updatedAt}
        </p>

        {/* Données cachées avec tag project-${id} */}
        <div className="text-xs text-gray-400 border-t pt-3">
          Cache tag : <code>project-{project.id}</code>
        </div>
      </div>
    </div>
  );
}
