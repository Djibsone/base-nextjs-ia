// Server Component — chargement moyen (1500ms)

type Project = {
  id: number;
  name: string;
  status: "active" | "completed" | "paused";
};

const statusStyles: Record<Project["status"], string> = {
  active: "bg-green-100 text-green-700",
  completed: "bg-gray-100 text-gray-600",
  paused: "bg-orange-100 text-orange-600",
};

const statusLabels: Record<Project["status"], string> = {
  active: "Actif",
  completed: "Terminé",
  paused: "En pause",
};

async function fetchRecentProjects(): Promise<Project[]> {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return [
    { id: 1, name: "MacBook Pro", status: "active" },
    { id: 2, name: "Dell XPS", status: "paused" },
    { id: 3, name: "iPhone 14", status: "completed" },
  ];
}

export default async function RecentProjects() {
  const projects = await fetchRecentProjects();

  return (
    <ul className="space-y-2">
      {projects.map((project) => (
        <li
          key={project.id}
          className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg"
        >
          <span className="text-sm font-medium text-gray-800">
            {project.name}
          </span>
          <span
            className={`text-xs px-2 py-1 rounded-full font-medium ${statusStyles[project.status]}`}
          >
            {statusLabels[project.status]}
          </span>
        </li>
      ))}
    </ul>
  );
}
