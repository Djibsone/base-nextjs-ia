"use client";

// Client Component — filtre les projets en temps réel côté navigateur
// Reçoit les données depuis le Server Component parent via props

import { useState } from "react";
import type { Project } from "@/app/projects/page";
import ProjectCard from "./project-card";

type ProjectSearchProps = {
  projects: Project[]; // tableau de projets reçu depuis le serveur
};

export default function ProjectSearch({ projects }: ProjectSearchProps) {
  const [searchTerm, setSearchTerm] = useState("");

  // Filtre calculé à partir du state — pas besoin de useEffect
  // Se recalcule automatiquement à chaque re-render déclenché par setSearchTerm
  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div>
      {/* Champ de recherche — déclenche un re-render à chaque frappe */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Rechercher un projet..."
        className="w-full max-w-sm mb-6 border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Résultat du filtre */}
      {filteredProjects.length === 0 ? (
        <p className="text-gray-400 text-sm">
          Aucun projet trouvé pour {searchTerm}
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map((project) => (
            // ProjectCard reste Server Component — pas de hook, pas d'événement
            // Importé ici depuis un Client Component → devient client automatiquement
            // C'est acceptable car ProjectCard est un composant d'affichage simple
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
