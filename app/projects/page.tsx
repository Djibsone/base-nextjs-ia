import ProjectCard from "@/components/ui/project-card";

export type Project = {
  id: number;
  name: string;
  price: number;
  description: string;
  status: "active" | "completed" | "paused";
};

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
  const projects = await fetchProjects();
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Projets</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
