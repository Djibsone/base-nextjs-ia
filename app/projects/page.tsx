// Server Component — pas de 'use client'
// async/await autorisé directement dans le composant
import ProjectSearch from "@/components/projects/project-search";

export type Project = {
  id: number;
  name: string;
  price: number;
  description: string;
  status: "active" | "completed" | "paused";
};

// Simulation d'un fetch base de données avec délai réaliste
async function fetchProjects(): Promise<Project[]> {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return [
    {
      id: 1,
      name: "MacBook Pro",
      price: 2499,
      description: "Laptop professionnel",
      status: "active",
    },
    {
      id: 2,
      name: "Dell XPS",
      price: 1899,
      description: "Laptop performant",
      status: "paused",
    },
    {
      id: 3,
      name: "Samsung Galaxy",
      price: 1000,
      description: "Téléphone portable",
      status: "completed",
    },
    {
      id: 4,
      name: "iPhone 14",
      price: 999,
      description: "Téléphone Apple",
      status: "active",
    },
    {
      id: 5,
      name: "Android Pixel",
      price: 888,
      description: "Téléphone Google",
      status: "active",
    },
  ];
}

export default async function ProjectsPage() {
  // Fetch des données côté serveur — jamais envoyé au navigateur
  const projects = await fetchProjects();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Projets</h1>

      {/* On passe les données au Client Component via props */}
      {/* ProjectSearch gère le filtre et l'affichage des cartes */}
      <ProjectSearch projects={projects} />
    </div>
  );
}
