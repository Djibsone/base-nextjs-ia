import Link from "next/link";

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
  const project = await fetchProjects();
  return (
    <ul>
      {project.map((project) => (
        <li key={project.id}>
          <Link href={`/projects/${project.id}`}>{project.name}</Link>
          <p>{project.price}</p>
          <p>{project.description}</p>
          <span
            className={`${
              project.status === "active"
                ? "text-green-500"
                : project.status === "paused"
                  ? "text-yellow-500"
                  : "text-gray-500"
            }`}
          >
            {project.status}
          </span>
        </li>
      ))}
    </ul>
  );
}
